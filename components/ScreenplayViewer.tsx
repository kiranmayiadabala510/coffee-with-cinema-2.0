
import React from 'react';

interface Props {
  content: string;
}

const ScreenplayViewer: React.FC<Props> = ({ content }) => {
  // Simple regex-based formatting for screenplay look
  const formatScreenplay = (text: string) => {
    return text.split('\n').map((line, i) => {
      // Scene Heading
      if (line.match(/^(EXT\.|INT\.)/)) {
        return <div key={i} className="font-bold uppercase my-6 tracking-wide text-white">{line}</div>;
      }
      // Character
      if (line.match(/^[A-Z\s]+$/) && line.trim().length > 1 && !line.includes('EXT.') && !line.includes('INT.')) {
        return <div key={i} className="text-center w-full max-w-[50%] mx-auto mt-8 font-bold text-white">{line}</div>;
      }
      // Dialogue
      if (line.startsWith('    ') || (i > 0 && content.split('\n')[i-1].match(/^[A-Z\s]+$/))) {
        return <div key={i} className="text-center w-full max-w-[60%] mx-auto mb-2 text-neutral-300">{line.trim()}</div>;
      }
      // Parenthetical
      if (line.trim().startsWith('(') && line.trim().endsWith(')')) {
          return <div key={i} className="text-center w-full max-w-[40%] mx-auto italic text-neutral-400 text-sm">{line.trim()}</div>;
      }
      // Standard action
      return <div key={i} className="mb-4 leading-relaxed text-neutral-400">{line}</div>;
    });
  };

  return (
    <div className="bg-neutral-900 border border-neutral-800 p-8 md:p-16 rounded-3xl shadow-2xl overflow-x-hidden">
      <div className="max-w-2xl mx-auto font-mono text-[14px] leading-6">
        {formatScreenplay(content)}
      </div>
    </div>
  );
};

export default ScreenplayViewer;
