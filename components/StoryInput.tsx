
import React, { useState } from 'react';
import { Genre, DraftType } from '../types';

interface Props {
  onGenerate: (story: string, genre: Genre, draft: DraftType) => void;
}

const StoryInput: React.FC<Props> = ({ onGenerate }) => {
  const [story, setStory] = useState('');
  const [genre, setGenre] = useState<Genre>(Genre.THRILLER);
  const [draft, setDraft] = useState<DraftType>(DraftType.CINEMATIC);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (story.trim()) onGenerate(story, genre, draft);
  };

  return (
    <div className="max-w-3xl mx-auto animate-fade-in py-10">
      <div className="mb-12">
        <h2 className="text-4xl font-serif font-black mb-4">Start Your Production</h2>
        <p className="text-neutral-400">Describe your story concept in a few sentences. AI will handle the rest.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8 bg-neutral-900/50 p-8 rounded-3xl border border-neutral-800 backdrop-blur-md">
        <div>
          <label className="block text-xs uppercase tracking-widest text-neutral-500 font-bold mb-4">Storyline</label>
          <textarea 
            value={story}
            onChange={(e) => setStory(e.target.value)}
            placeholder="A detective discovers that the murder he's investigating was committed by his future self..."
            className="w-full bg-black/50 border border-neutral-800 rounded-2xl px-6 py-5 h-48 focus:border-red-500 focus:outline-none transition-all resize-none text-lg"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <label className="block text-xs uppercase tracking-widest text-neutral-500 font-bold mb-4">Genre</label>
            <select 
              value={genre}
              onChange={(e) => setGenre(e.target.value as Genre)}
              className="w-full bg-black/50 border border-neutral-800 rounded-xl px-4 py-4 focus:border-red-500 focus:outline-none transition-all appearance-none"
            >
              {Object.values(Genre).map(g => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-neutral-500 font-bold mb-4">Draft Style</label>
            <div className="flex bg-black/50 rounded-xl p-1 border border-neutral-800">
              {Object.values(DraftType).map(d => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDraft(d)}
                  className={`flex-1 py-3 text-sm rounded-lg transition-all ${
                    draft === d ? 'bg-red-700 text-white shadow-lg' : 'text-neutral-500 hover:text-neutral-300'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button 
          type="submit"
          disabled={!story.trim()}
          className="w-full py-5 bg-white text-black font-black uppercase tracking-widest rounded-2xl hover:bg-neutral-200 transition-all disabled:opacity-30 disabled:cursor-not-allowed text-sm shadow-xl shadow-white/5"
        >
          Initialize Pre-Production
        </button>
      </form>

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 opacity-30">
        <div className="p-6 border border-neutral-800 rounded-2xl text-center">
          <h4 className="font-serif font-bold text-lg mb-2">Screenplay</h4>
          <p className="text-xs">Formatted industry script</p>
        </div>
        <div className="p-6 border border-neutral-800 rounded-2xl text-center">
          <h4 className="font-serif font-bold text-lg mb-2">Storyboard</h4>
          <p className="text-xs">AI Generated Visuals</p>
        </div>
        <div className="p-6 border border-neutral-800 rounded-2xl text-center">
          <h4 className="font-serif font-bold text-lg mb-2">Narration</h4>
          <p className="text-xs">Cinematic Voiceover</p>
        </div>
      </div>
    </div>
  );
};

export default StoryInput;
