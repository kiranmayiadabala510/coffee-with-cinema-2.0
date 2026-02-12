
import React, { useState } from 'react';

interface Props {
  onStart: (username: string) => void;
}

const LandingPage: React.FC<Props> = ({ onStart }) => {
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) onStart(name.trim());
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-purple-900/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-red-900/20 blur-[120px] rounded-full"></div>
      </div>

      <div className="z-10 text-center px-4 max-w-4xl animate-fade-in">
        <h2 className="text-red-500 font-bold uppercase tracking-[0.3em] mb-4 text-sm">Pre-Production Studio 2.0</h2>
        <h1 className="text-6xl md:text-8xl font-serif font-black mb-6 bg-gradient-to-r from-white via-red-200 to-purple-200 bg-clip-text text-transparent">
          Coffee-with-Cinema
        </h1>
        <p className="text-xl md:text-2xl text-neutral-400 font-light mb-10 max-w-2xl mx-auto leading-relaxed">
          Transform your raw story ideas into industry-grade screenplays, character profiles, and visual storyboards using the power of generative AI.
        </p>
        
        <button 
          onClick={() => setShowModal(true)}
          className="group relative px-10 py-5 bg-red-700 hover:bg-red-600 transition-all rounded-full overflow-hidden shadow-2xl shadow-red-900/40"
        >
          <span className="relative z-10 font-bold tracking-widest uppercase text-sm">Enter the Studio</span>
          <div className="absolute inset-0 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 bg-white/10"></div>
        </button>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/80 backdrop-blur-md">
          <div className="bg-neutral-900 border border-neutral-800 p-8 rounded-3xl w-full max-w-md animate-fade-in shadow-2xl">
            <h3 className="text-2xl font-serif font-bold mb-2">Director's Access</h3>
            <p className="text-neutral-500 mb-6">Please enter your name to initialize your studio workspace.</p>
            <form onSubmit={handleSubmit}>
              <input 
                autoFocus
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Director Name"
                className="w-full bg-black border border-neutral-800 rounded-xl px-5 py-4 mb-6 focus:border-red-500 focus:outline-none transition-colors"
              />
              <div className="flex gap-4">
                <button 
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-4 text-neutral-400 hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  disabled={!name.trim()}
                  className="flex-1 py-4 bg-red-700 hover:bg-red-600 disabled:opacity-50 transition-colors font-bold rounded-xl"
                >
                  Join Studio
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <footer className="absolute bottom-10 text-neutral-600 text-sm tracking-widest uppercase font-medium">
        Hackathon Prototype &copy; 2024
      </footer>
    </div>
  );
};

export default LandingPage;
