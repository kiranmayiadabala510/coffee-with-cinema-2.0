
import React from 'react';
import { GenerationState } from '../types';

const Loader: React.FC<GenerationState> = ({ step, progress }) => {
  return (
    <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex flex-col items-center justify-center p-8">
      <div className="w-full max-w-md text-center">
        <div className="relative mb-12 flex justify-center">
          <div className="w-32 h-32 border-t-2 border-r-2 border-red-700 rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-20 h-20 border-b-2 border-l-2 border-purple-800 rounded-full animate-spin-slow"></div>
          </div>
          <div className="absolute inset-0 flex items-center justify-center font-serif text-2xl font-black text-white">
            {progress}%
          </div>
        </div>

        <h3 className="text-2xl font-serif font-black mb-2 animate-pulse text-white">Directing AI...</h3>
        <p className="text-neutral-500 uppercase tracking-[0.3em] text-[10px] font-bold mb-8 h-4">{step}</p>
        
        <div className="w-full h-1 bg-neutral-900 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-purple-800 to-red-600 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        
        <div className="mt-12 space-y-2 opacity-40">
           <p className="text-[10px] text-neutral-500 font-medium italic">"Every great film starts with coffee and a blank page."</p>
        </div>
      </div>
      
      <style>{`
        .animate-spin-slow {
          animation: spin 3s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Loader;
