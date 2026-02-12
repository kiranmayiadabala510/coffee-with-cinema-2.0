
import React, { useState } from 'react';
import { Project } from '../types';
import CharacterProfile from './CharacterProfile';
import StoryboardGrid from './StoryboardGrid';
import VoicePlayer from './VoicePlayer';
import ScreenplayViewer from './ScreenplayViewer';

interface Props {
  project: Project;
}

const ProjectViewer: React.FC<Props> = ({ project }) => {
  const [tab, setTab] = useState<'screenplay' | 'storyboard' | 'characters' | 'audio'>('screenplay');

  const handleDownload = (format: 'txt' | 'pdf') => {
    const content = `
TITLE: ${project.title.toUpperCase()}
GENRE: ${project.genre}
STORYLINE: ${project.storyline}

--- SCREENPLAY ---
${project.screenplay}

--- CHARACTERS ---
${project.characters.map(c => `${c.name} (${c.role}): ${c.description}`).join('\n')}

--- SOUND DESIGN ---
${project.soundDesign}
    `;

    if (format === 'txt') {
      const blob = new Blob([content], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${project.title.replace(/\s+/g, '_')}.txt`;
      a.click();
    } else if (format === 'pdf') {
      window.print(); // Simple PDF alternative for browser-based prototypes
    }
  };

  return (
    <div className="animate-fade-in pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
        <div>
          <h2 className="text-5xl font-serif font-black mb-2">{project.title}</h2>
          <p className="text-neutral-500 uppercase tracking-widest text-xs font-bold">
            {project.genre} • {project.draftType} Production
          </p>
        </div>
        
        <div className="flex gap-4">
          <button 
            onClick={() => handleDownload('txt')}
            className="px-6 py-3 bg-neutral-900 border border-neutral-800 hover:border-neutral-700 rounded-xl text-sm transition-all flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Export TXT
          </button>
          <button 
            onClick={() => handleDownload('pdf')}
            className="px-6 py-3 bg-red-800/80 hover:bg-red-800 rounded-xl text-sm transition-all flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            Print/PDF
          </button>
        </div>
      </div>

      <div className="flex border-b border-neutral-800 mb-8 sticky top-0 bg-neutral-950/80 backdrop-blur-md z-20">
        {[
          { id: 'screenplay', label: 'Screenplay' },
          { id: 'storyboard', label: 'Storyboard' },
          { id: 'characters', label: 'Characters' },
          { id: 'audio', label: 'Sound & Audio' }
        ].map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id as any)}
            className={`px-8 py-5 text-sm font-bold uppercase tracking-widest transition-all relative ${
              tab === t.id ? 'text-white' : 'text-neutral-500 hover:text-neutral-300'
            }`}
          >
            {t.label}
            {tab === t.id && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-600"></div>
            )}
          </button>
        ))}
      </div>

      <div className="min-h-[500px]">
        {tab === 'screenplay' && (
          <div className="space-y-12">
            <ScreenplayViewer content={project.screenplay} />
            
            {project.variations.length > 0 && (
              <div className="border-t border-neutral-800 pt-12">
                <h3 className="text-2xl font-serif font-bold mb-6">Script Variations</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {project.variations.map((v, i) => (
                    <div key={i} className="p-6 bg-neutral-900/50 rounded-2xl border border-neutral-800">
                      <h4 className="text-xs uppercase tracking-widest text-red-500 font-bold mb-4">{v.type}</h4>
                      <div className="text-sm text-neutral-400 font-mono whitespace-pre-wrap line-clamp-[12]">
                        {v.content}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
        
        {tab === 'storyboard' && (
          <StoryboardGrid scenes={project.scenes} images={project.storyboardImages} />
        )}
        
        {tab === 'characters' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {project.characters.map((c, i) => (
              <CharacterProfile key={i} character={c} />
            ))}
          </div>
        )}
        
        {tab === 'audio' && (
          <div className="max-w-4xl mx-auto space-y-12">
             <VoicePlayer audioUrl={project.narrationAudio} title={project.title} />
             <div className="bg-neutral-900/50 p-8 rounded-3xl border border-neutral-800">
               <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                 <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                 </svg>
                 Sound Design Strategy
               </h3>
               <p className="text-neutral-400 whitespace-pre-wrap leading-relaxed">{project.soundDesign}</p>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               {project.scenes.map((s, i) => (
                 <div key={i} className="p-6 border border-neutral-800 rounded-2xl">
                    <h4 className="text-sm font-bold text-neutral-300 mb-2">{s.title}</h4>
                    <p className="text-xs text-neutral-500 italic">" {s.audioPrompt} "</p>
                 </div>
               ))}
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectViewer;
