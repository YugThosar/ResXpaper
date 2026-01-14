
import React, { useState, useCallback } from 'react';
import { SearchState, Paper } from './types';
import { searchResearchPapers } from './geminiService';
import SearchBox from './components/SearchBox';
import PaperTable from './components/PaperTable';

const App: React.FC = () => {
  const [state, setState] = useState<SearchState>({
    topic: '',
    keywords: [],
    results: [],
    sources: [],
    isLoading: false,
    error: null,
  });

  const handleSearch = useCallback(async (topic: string, keywords: string[]) => {
    setState(prev => ({ 
      ...prev, 
      isLoading: true, 
      error: null, 
      topic, 
      keywords 
    }));

    try {
      const { papers, sources } = await searchResearchPapers(topic, keywords);
      setState(prev => ({
        ...prev,
        results: papers,
        sources: sources,
        isLoading: false,
      }));
    } catch (err: any) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: err.message || "Something went wrong. Please check your connection and try again.",
      }));
    }
  }, []);

  const exportToCSV = () => {
    if (state.results.length === 0) return;

    const headers = ["Paper Name", "Authors", "Year", "Key Focus", "Paper URL", "Artifacts"];
    const rows = state.results.map(paper => [
      `"${paper.title.replace(/"/g, '""')}"`,
      `"${paper.authors.join(', ').replace(/"/g, '""')}"`,
      paper.year,
      `"${paper.keyFocus.replace(/"/g, '""')}"`,
      paper.paperUrl,
      `"${paper.artifacts.map(a => `${a.type}: ${a.url}`).join('; ')}"`
    ]);

    const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `research_papers_${state.topic.replace(/\s+/g, '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Hero Header */}
      <header className="bg-slate-900 text-white pt-16 pb-24 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-slate-800 text-indigo-400 text-sm font-semibold mb-6 border border-slate-700">
            <i className="fa-solid fa-graduation-cap mr-2"></i>
            Advanced Academic Search
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
            Find Research <span className="text-indigo-400">with Artifacts</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Instant search for papers published after 2023 with verified code repositories, 
            datasets, and models.
          </p>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-20">
        <SearchBox onSearch={handleSearch} isLoading={state.isLoading} />

        <div className="mt-16">
          {state.error && (
            <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-md flex items-center gap-3 animate-pulse mb-8">
              <i className="fa-solid fa-circle-exclamation text-red-400 text-xl"></i>
              <p className="text-red-700 font-medium">{state.error}</p>
            </div>
          )}

          {state.isLoading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="relative w-16 h-16 mb-6">
                <div className="absolute inset-0 border-4 border-indigo-200 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
              </div>
              <p className="text-slate-600 font-medium text-lg">Analyzing publication history...</p>
              <p className="text-slate-400 text-sm mt-2">Checking GitHub, Hugging Face and ArXiv</p>
            </div>
          ) : (
            <>
              {state.results.length > 0 ? (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row justify-between items-center gap-4 border-b border-slate-200 pb-4">
                    <div className="flex flex-col">
                      <h2 className="text-2xl font-bold text-slate-900">
                        Discovery for <span className="text-indigo-600">"{state.topic}"</span>
                      </h2>
                      <span className="text-sm text-slate-500 font-medium">
                        Showing {state.results.length} verified results
                      </span>
                    </div>
                    
                    <button
                      onClick={exportToCSV}
                      className="inline-flex items-center px-4 py-2 bg-emerald-600 text-white text-sm font-bold rounded-lg hover:bg-emerald-700 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500"
                    >
                      <i className="fa-solid fa-file-export mr-2"></i>
                      Export CSV
                    </button>
                  </div>

                  {/* TABLE VIEW */}
                  <PaperTable papers={state.results} />

                  {state.sources.length > 0 && (
                    <div className="mt-12 bg-white p-6 rounded-xl border border-slate-200">
                      <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                        <i className="fa-solid fa-link text-slate-400"></i> Search Grounding Sources
                      </h3>
                      <div className="flex flex-wrap gap-3">
                        {state.sources.map((source, idx) => (
                          <a
                            key={idx}
                            href={source.uri}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-indigo-600 hover:text-indigo-800 hover:underline bg-slate-50 px-3 py-1.5 rounded-md border border-slate-100 flex items-center gap-2"
                          >
                            <span className="truncate max-w-[200px]">{source.title}</span>
                            <i className="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : state.topic && !state.isLoading && (
                <div className="text-center py-24 bg-white rounded-2xl border-2 border-dashed border-slate-200">
                  <div className="bg-slate-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <i className="fa-solid fa-microscope text-3xl text-slate-400"></i>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">No results found yet</h3>
                  <p className="text-slate-500 max-w-sm mx-auto">
                    Try adjusting your topic or removing some keywords to broaden the search.
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 py-12 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="bg-slate-900 text-white p-2 rounded-lg">
              <i className="fa-solid fa-flask text-sm"></i>
            </div>
            <span className="font-bold text-slate-900">ArtifactFinder AI</span>
          </div>
          <p className="text-slate-500 text-sm text-center md:text-left">
            Research must be reproducible. We only index papers with artifacts.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-slate-400 hover:text-slate-600 transition-colors"><i className="fa-brands fa-github text-xl"></i></a>
            <a href="#" className="text-slate-400 hover:text-slate-600 transition-colors"><i className="fa-brands fa-twitter text-xl"></i></a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
