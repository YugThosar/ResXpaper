
import React from 'react';
import { Paper } from '../types';

interface PaperTableProps {
  papers: Paper[];
}

const PaperTable: React.FC<PaperTableProps> = ({ papers }) => {
  return (
    <div className="overflow-x-auto bg-white rounded-xl shadow-sm border border-slate-200">
      <table className="min-w-full divide-y divide-slate-200">
        <thead className="bg-slate-50">
          <tr>
            <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
              Paper Name
            </th>
            <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
              Author Name
            </th>
            <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
              Key Focus
            </th>
            <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
              Artifact
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-slate-200">
          {papers.map((paper) => (
            <tr key={paper.id} className="hover:bg-slate-50 transition-colors">
              <td className="px-6 py-4">
                <div className="flex flex-col">
                  <a 
                    href={paper.paperUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 line-clamp-2"
                  >
                    {paper.title}
                  </a>
                  <span className="text-[10px] text-slate-400 mt-1 uppercase font-medium">
                    {paper.venue || 'ArXiv'} • {paper.year}
                  </span>
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="text-sm text-slate-600 truncate max-w-[200px]" title={paper.authors.join(', ')}>
                  {paper.authors.join(', ')}
                </div>
              </td>
              <td className="px-6 py-4">
                <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
                  {paper.keyFocus}
                </span>
              </td>
              <td className="px-6 py-4">
                <div className="flex flex-wrap gap-2">
                  {paper.artifacts.length > 0 ? (
                    paper.artifacts.map((art, idx) => (
                      <a
                        key={idx}
                        href={art.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-2 py-1 rounded text-[11px] font-bold bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 transition-colors"
                      >
                        <i className={`fa-solid ${art.type === 'code' ? 'fa-code' : art.type === 'dataset' ? 'fa-database' : 'fa-box'} mr-1`}></i>
                        {art.type.toUpperCase()}
                      </a>
                    ))
                  ) : (
                    <span className="text-xs text-slate-400 italic">None</span>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PaperTable;
