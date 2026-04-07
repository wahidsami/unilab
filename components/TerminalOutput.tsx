
import React, { useState, useEffect } from 'react';
import { TERMINAL_LINES } from '../constants';

const TerminalOutput: React.FC = () => {
  const [lines, setLines] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setLines(prev => {
        const nextLines = [...prev, TERMINAL_LINES[currentIndex]];
        // Keep only the last 6 lines for that scrolling terminal look
        if (nextLines.length > 6) nextLines.shift();
        return nextLines;
      });
      setCurrentIndex(prev => (prev + 1) % TERMINAL_LINES.length);
    }, 1500);

    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <div className="mt-4 font-mono text-cyan-400/80 text-xs md:text-sm tracking-wider h-20 overflow-hidden text-center max-w-lg mx-auto">
      {lines.map((line, idx) => (
        <div key={`${idx}-${line}`} className="animate-pulse py-0.5 opacity-0 animate-[fadeIn_0.3s_ease-out_forwards]">
          <span className="text-cyan-600 mr-2">{">"}</span>
          {line}
        </div>
      ))}
      <div className="mt-1 w-2 h-4 bg-cyan-400 inline-block animate-[blink_1s_step-end_infinite]"></div>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes blink {
          50% { opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default TerminalOutput;
