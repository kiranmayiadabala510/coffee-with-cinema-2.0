
import React from 'react';
import { Scene } from '../types';

interface Props {
  scenes: Scene[];
  images: string[];
}

const StoryboardGrid: React.FC<Props> = ({ scenes, images }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      {scenes.map((scene, i) => (
        <div key={i} className="space-y-4 group">
          <div className="relative aspect-video bg-neutral-900 rounded-3xl overflow-hidden border border-neutral-800 shadow-xl group-hover:border-red-900/50 transition-all">
            {images[i] ? (
              <img src={images[i]} alt={scene.title} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center opacity-20">
                <svg className="w-12 h-12 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex items-end">
               <p className="text-white text-sm font-medium">{scene.visualPrompt}</p>
            </div>
            <div className="absolute top-4 left-4 bg-red-700 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
              Scene {i + 1}
            </div>
          </div>
          <div className="px-2">
            <h4 className="font-serif text-xl font-bold mb-1">{scene.title}</h4>
            <p className="text-neutral-400 text-sm leading-relaxed">{scene.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StoryboardGrid;
