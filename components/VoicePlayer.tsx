
import React, { useRef, useState, useEffect } from 'react';

interface Props {
  audioUrl?: string;
  title: string;
}

const VoicePlayer: React.FC<Props> = ({ audioUrl, title }) => {
  const audioContextRef = useRef<AudioContext | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  // Note: PCM base64 needs manual decoding
  const playPcm = async () => {
    if (!audioUrl) return;

    if (isPlaying) {
      // In a real app, we'd stop the source. For prototype simplicity, we toggle state.
      setIsPlaying(false);
      return;
    }

    try {
      setIsPlaying(true);
      const base64Data = audioUrl.split(',')[1];
      const binaryString = atob(base64Data);
      const len = binaryString.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }

      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      audioContextRef.current = ctx;

      const dataInt16 = new Int16Array(bytes.buffer);
      const buffer = ctx.createBuffer(1, dataInt16.length, 24000);
      const channelData = buffer.getChannelData(0);
      for (let i = 0; i < dataInt16.length; i++) {
        channelData[i] = dataInt16[i] / 32768.0;
      }

      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);
      source.onended = () => setIsPlaying(false);
      source.start();

      // Simple progress simulation
      const duration = buffer.duration;
      let start = Date.now();
      const interval = setInterval(() => {
        const elapsed = (Date.now() - start) / 1000;
        const p = Math.min((elapsed / duration) * 100, 100);
        setProgress(p);
        if (p >= 100) clearInterval(interval);
      }, 100);

    } catch (e) {
      console.error(e);
      setIsPlaying(false);
    }
  };

  return (
    <div className="bg-gradient-to-r from-neutral-900 to-neutral-950 border border-neutral-800 rounded-3xl p-10 flex flex-col items-center text-center shadow-2xl relative overflow-hidden group">
      <div className="absolute inset-0 bg-red-900/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
      
      <div className="relative z-10 w-full">
        <div className="mb-6 flex justify-center">
          <div className={`w-20 h-20 rounded-full bg-red-700/20 border border-red-700/50 flex items-center justify-center transition-all ${isPlaying ? 'scale-110 shadow-[0_0_30px_rgba(185,28,28,0.4)]' : ''}`}>
             <svg className={`w-10 h-10 text-red-500 ${isPlaying ? 'animate-pulse' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
             </svg>
          </div>
        </div>
        
        <h3 className="text-2xl font-serif font-black mb-2">Cinematic Narration</h3>
        <p className="text-neutral-500 text-sm mb-8 uppercase tracking-widest">Voice: Kore (Dramatic Bass)</p>

        {!audioUrl ? (
          <div className="bg-black/40 px-6 py-4 rounded-xl border border-neutral-800 text-neutral-600 text-sm italic">
            Narration failed to generate or is still processing...
          </div>
        ) : (
          <div className="w-full space-y-6">
             <div className="relative h-2 w-full bg-neutral-800 rounded-full overflow-hidden">
                <div 
                  className="absolute left-0 top-0 h-full bg-red-600 transition-all duration-300"
                  style={{ width: `${progress}%` }}
                ></div>
             </div>

             <button 
               onClick={playPcm}
               className="w-full md:w-auto px-12 py-4 bg-white text-black font-black uppercase tracking-widest rounded-xl hover:bg-neutral-200 transition-all shadow-xl flex items-center justify-center gap-3 mx-auto"
             >
               {isPlaying ? (
                 <><div className="w-4 h-4 bg-black"></div> Stop Playing</>
               ) : (
                 <><svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg> Hear the Vision</>
               )}
             </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default VoicePlayer;
