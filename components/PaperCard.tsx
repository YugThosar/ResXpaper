
import React from 'react';
import { Paper } from '../types';

interface PaperCardProps {
  paper: Paper;
}

const PaperCard: React.FC<PaperCardProps> = ({ paper }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow flex flex-col h-full">
      <div className="p-6 flex-grow">
        <div className="flex justify-between items-start mb-3">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            {paper.year}
          </span>
          {paper.venue && (
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              {paper.venue}
            </span>
          )}
        </div>
        
        <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-2">
          {paper.title}
        </h3>
        
        <p className="text-sm text-slate-600 mb-4 italic">
          {paper.authors.join(', ')}
        </p>
        
        <p className="text-sm text-slate-700 line-clamp-4 mb-4">
          {paper.abstract}
        </p>

        <div className="space-y-2 mt-4">
          <h4 className="text-xs font-bold text-slate-500 uppercase flex items-center gap-2">
            <i className="fa-solid fa-box-open text-indigo-500"></i> Artifacts Found
          </h4>
          <div className="flex flex-wrap gap-2">
            {paper.artifacts.map((art, idx) => (
              <a
                key={idx}
                href={art.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition-colors border border-indigo-200"
                title={art.description}
              >
                <i className={`fa-solid ${art.type === 'code' ? 'fa-code' : art.type === 'dataset' ? 'fa-database' : 'fa-link'} mr-2`}></i>
                {art.type.charAt(0).toUpperCase() + art.type.slice(1)}
              </a>
            ))}
          </div>
        </div>
      </div>
      
      <div className="bg-slate-50 px-6 py-4 border-t border-slate-200">
        <a
          href={paper.paperUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-slate-900 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 transition-colors"
        >
          View Full Paper
          <i className="fa-solid fa-arrow-up-right-from-square ml-2 text-xs"></i>
        </a>
      </div>
    </div>
  );
};

export default PaperCard;
