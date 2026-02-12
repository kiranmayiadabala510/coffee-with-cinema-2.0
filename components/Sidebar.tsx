
import React from 'react';
import { Project } from '../types';

interface Props {
  projects: Project[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onNew: () => void;
  onDelete: (id: string) => void;
  user: string;
  onLogout: () => void;
}

const Sidebar: React.FC<Props> = ({ projects, activeId, onSelect, onNew, onDelete, user, onLogout }) => {
  return (
    <aside className="w-72 bg-neutral-900 border-r border-neutral-800 flex flex-col">
      <div className="p-6 border-b border-neutral-800">
        <div className="flex items-center gap-3 mb-6">
           <div className="w-10 h-10 bg-red-700 rounded-full flex items-center justify-center font-bold text-lg">C</div>
           <div>
             <h2 className="font-serif font-bold text-sm">Coffee-Cinema</h2>
             <p className="text-[10px] uppercase tracking-widest text-neutral-500">v2.0 Production</p>
           </div>
        </div>
        
        <button 
          onClick={onNew}
          className="w-full flex items-center justify-center gap-2 py-3 bg-red-900/30 hover:bg-red-900/50 border border-red-800/50 text-red-200 rounded-xl transition-all font-semibold text-sm"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Script
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        <h3 className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 font-bold px-2 py-2">Archives</h3>
        {projects.length === 0 ? (
          <p className="text-xs text-neutral-600 italic px-2">No projects yet.</p>
        ) : (
          projects.map(project => (
            <div 
              key={project.id}
              className={`group flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all ${
                activeId === project.id ? 'bg-neutral-800 text-white' : 'text-neutral-500 hover:bg-neutral-800/50'
              }`}
              onClick={() => onSelect(project.id)}
            >
              <div className="truncate flex-1">
                <p className="text-sm font-medium truncate">{project.title}</p>
                <p className="text-[10px] opacity-50">{project.genre} • {new Date(project.timestamp).toLocaleDateString()}</p>
              </div>
              <button 
                onClick={(e) => { e.stopPropagation(); onDelete(project.id); }}
                className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-500 transition-all"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          ))
        )}
      </div>

      <div className="p-4 bg-black/20 border-t border-neutral-800">
        <div className="flex items-center gap-3 px-2 py-2">
          <div className="w-8 h-8 rounded-full bg-neutral-800 flex items-center justify-center text-xs font-bold text-neutral-400">
            {user.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 truncate">
            <p className="text-xs font-bold truncate text-neutral-300">{user}</p>
            <button onClick={onLogout} className="text-[10px] text-neutral-600 hover:text-red-500 uppercase tracking-tighter transition-colors">Sign Out</button>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
