import React, { useState, useEffect } from 'react';

interface RainColumn {
  id: number;
  x: number;
  chars: string[];
  speeds: number[];
}

const MatrixRain: React.FC = () => {
  const [columns, setColumns] = useState<RainColumn[]>([]);

  useEffect(() => {
    const createColumns = () => {
      // Create columns across the screen width - doubled amount
      const columnCount = Math.floor(window.innerWidth / 20); // One column every 20px (doubled from 40px)
      const newColumns: RainColumn[] = [];

      for (let i = 0; i < columnCount; i++) {
        const x = (i * 20) + Math.random() * 10;
        const charCount = Math.floor(Math.random() * 10) + 5; // 5-14 chars per column (more characters)
        const chars: string[] = [];
        const speeds: number[] = [];

        for (let j = 0; j < charCount; j++) {
          chars.push(Math.random() < 0.5 ? '0' : '1');
          speeds.push(0.5 + Math.random() * 1.5); // Varying speeds
        }

        newColumns.push({
          id: i,
          x,
          chars,
          speeds,
        });
      }

      setColumns(newColumns);
    };

    createColumns();

    // Handle window resize
    const handleResize = () => {
      createColumns();
    };
    window.addEventListener('resize', handleResize);

    // Update animation - change characters periodically
    const interval = setInterval(() => {
      setColumns(prev => prev.map(col => ({
        ...col,
        chars: col.chars.map(() => Math.random() < 0.5 ? '0' : '1'),
      })));
    }, 200); // Change characters every 200ms

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {columns.map(column => (
        <div
          key={column.id}
          className="absolute font-mono text-xs"
          style={{
            left: `${column.x}px`,
            top: '-50px',
            color: 'rgba(34, 211, 238, 0.25)',
            animation: `matrixRain ${3 + Math.random() * 2}s linear infinite`,
            animationDelay: `${Math.random() * 3}s`,
          }}
        >
          {column.chars.map((char, idx) => (
            <div
              key={idx}
              style={{
                opacity: Math.max(0, 1 - (idx * 0.1)), // Fade out as we go down (less fade for more contrast)
              }}
            >
              {char}
            </div>
          ))}
        </div>
      ))}
      <style>{`
        @keyframes matrixRain {
          0% {
            transform: translateY(0);
            opacity: 0;
          }
          3% {
            opacity: 0.25;
          }
          50% {
            opacity: 0.25;
          }
          70% {
            opacity: 0.15;
          }
          85% {
            opacity: 0.08;
          }
          100% {
            transform: translateY(550px);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default MatrixRain;
