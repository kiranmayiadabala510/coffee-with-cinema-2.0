
import React from 'react';
import { Character } from '../types';

interface Props {
  character: Character;
}

const CharacterProfile: React.FC<Props> = ({ character }) => {
  return (
    <div className="bg-neutral-900/50 border border-neutral-800 p-6 rounded-2xl hover:border-red-900/50 transition-all group">
      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-red-700 to-purple-900 mb-6 flex items-center justify-center font-black text-2xl text-white shadow-lg">
        {character.name.charAt(0)}
      </div>
      <h3 className="text-xl font-serif font-bold mb-1 text-white">{character.name}</h3>
      <p className="text-xs uppercase tracking-widest text-red-500 font-bold mb-4">{character.role}</p>
      <p className="text-neutral-400 text-sm mb-6 leading-relaxed">{character.description}</p>
      
      <div className="flex flex-wrap gap-2">
        {character.traits.map((t, i) => (
          <span key={i} className="px-3 py-1 bg-black/50 border border-neutral-800 rounded-full text-[10px] uppercase tracking-tighter text-neutral-500 font-bold">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
};

export default CharacterProfile;
