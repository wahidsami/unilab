
import React, { useState, useEffect } from 'react';
import { FLOATING_FRAGMENTS } from '../constants';

interface Fragment {
  id: number;
  text: string;
  top: string;
  left: string;
  delay: number;
  duration: number;
  animationType: number;
}

const BackgroundGlitch: React.FC = () => {
  const [activeFragments, setActiveFragments] = useState<Fragment[]>([]);

  useEffect(() => {
    const generateFragment = () => {
      const id = Date.now() + Math.random();
      const text = FLOATING_FRAGMENTS[Math.floor(Math.random() * FLOATING_FRAGMENTS.length)];
      const top = `${Math.floor(Math.random() * 85) + 5}%`;
      const left = `${Math.floor(Math.random() * 85) + 5}%`;
      const duration = 3 + Math.random() * 4; // 3-7 seconds
      const delay = Math.random() * 1.5;
      const animationType = Math.floor(Math.random() * 3); // 0, 1, or 2 for different animation styles
      
      const newFragment = { id, text, top, left, delay, duration, animationType };
      
      setActiveFragments(prev => [...prev, newFragment]);

      // Remove fragment after it finishes its animation cycle
      setTimeout(() => {
        setActiveFragments(prev => prev.filter(f => f.id !== id));
      }, (duration + delay) * 1000);
    };

    // Random interval between 0.5-2.5 seconds for more unpredictability
    const scheduleNext = () => {
      const nextDelay = 500 + Math.random() * 2000;
      const timeout = setTimeout(() => {
        if (activeFragments.length < 6) {
          generateFragment();
        }
        scheduleNext();
      }, nextDelay);
      return timeout;
    };

    const timeout = scheduleNext();
    return () => clearTimeout(timeout);
  }, [activeFragments]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {activeFragments.map(fragment => {
        const animationName = `glitchFragment${fragment.animationType}`;
        const flickerSpeed = 0.15 + Math.random() * 0.25;
        return (
          <div
            key={fragment.id}
            className="absolute font-mono text-xs md:text-sm text-cyan-500/20 uppercase tracking-[0.3em] whitespace-nowrap"
            style={{
              top: fragment.top,
              left: fragment.left,
              animation: `${animationName} ${fragment.duration}s linear ${fragment.delay}s forwards, flicker ${flickerSpeed}s infinite alternate`
            }}
          >
            {fragment.text}
          </div>
        );
      })}
      <style>{`
        @keyframes glitchFragment0 {
          0% { opacity: 0; transform: skew(0deg) translate(0, 0); }
          8% { opacity: 0.35; transform: skew(12deg) translate(-8px, -3px); }
          15% { opacity: 0.15; transform: skew(-25deg) translate(6px, 8px); }
          22% { opacity: 0.28; transform: skew(8deg) translate(-4px, 5px); }
          30% { opacity: 0.22; transform: skew(0deg) translate(0, 0); }
          75% { opacity: 0.18; transform: skew(-10deg) translate(3px, -2px); }
          85% { opacity: 0.32; transform: skew(15deg) translate(-7px, 4px); }
          100% { opacity: 0; transform: skew(0deg) translate(0, 0); }
        }

        @keyframes glitchFragment1 {
          0% { opacity: 0; transform: rotate(0deg) scale(1); }
          12% { opacity: 0.4; transform: rotate(5deg) scale(1.1) translateX(-6px); }
          18% { opacity: 0.2; transform: rotate(-8deg) scale(0.95) translateX(9px); }
          25% { opacity: 0.3; transform: rotate(3deg) scale(1.05) translateX(-4px); }
          35% { opacity: 0.25; transform: rotate(0deg) scale(1); }
          70% { opacity: 0.2; transform: rotate(-6deg) scale(1.08) translateX(5px); }
          82% { opacity: 0.35; transform: rotate(7deg) scale(0.92) translateX(-8px); }
          100% { opacity: 0; transform: rotate(0deg) scale(1); }
        }

        @keyframes glitchFragment2 {
          0% { opacity: 0; transform: translateY(0) scaleX(1); }
          10% { opacity: 0.3; transform: translateY(-10px) scaleX(1.2) skewX(10deg); }
          20% { opacity: 0.18; transform: translateY(8px) scaleX(0.8) skewX(-15deg); }
          28% { opacity: 0.32; transform: translateY(-5px) scaleX(1.15) skewX(8deg); }
          38% { opacity: 0.24; transform: translateY(0) scaleX(1); }
          72% { opacity: 0.19; transform: translateY(6px) scaleX(0.9) skewX(-12deg); }
          86% { opacity: 0.33; transform: translateY(-8px) scaleX(1.25) skewX(12deg); }
          100% { opacity: 0; transform: translateY(0) scaleX(1); }
        }
      `}</style>
    </div>
  );
};

export default BackgroundGlitch;
