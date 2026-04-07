
import React, { useState, useEffect, useCallback } from 'react';
import TerminalOutput from './components/TerminalOutput';
import BackgroundGlitch from './components/BackgroundGlitch';
import MatrixRain from './components/MatrixRain';
import AudioPlayer from './components/AudioPlayer';
import AudioSpectrum from './components/AudioSpectrum';
import { IMAGES } from './constants';

const App: React.FC = () => {
  const [glitchTimings, setGlitchTimings] = useState({
    flicker: 3 + Math.random() * 4,
    glitch1: 1.5 + Math.random() * 2.5,
    glitch2: 2 + Math.random() * 3,
    delay1: Math.random() * 0.5,
    delay2: Math.random() * 0.8,
  });

  const [audioContext, setAudioContext] = useState<AudioContext | null>(null);
  const [analyser, setAnalyser] = useState<AnalyserNode | null>(null);
  const [audioElement, setAudioElement] = useState<HTMLAudioElement | null>(null);

  const handleAudioReady = useCallback(
    (context: AudioContext, analyserNode: AnalyserNode, audio: HTMLAudioElement) => {
      setAudioContext(context);
      setAnalyser(analyserNode);
      setAudioElement(audio);
    },
    []
  );

  useEffect(() => {
    // Randomly regenerate timings every 8-15 seconds for more unpredictability
    const interval = setInterval(() => {
      setGlitchTimings({
        flicker: 3 + Math.random() * 4,
        glitch1: 1.5 + Math.random() * 2.5,
        glitch2: 2 + Math.random() * 3,
        delay1: Math.random() * 0.5,
        delay2: Math.random() * 0.8,
      });
    }, 8000 + Math.random() * 7000);

    return () => clearInterval(interval);
  }, []);

  return (
    <main 
      className="relative w-screen h-screen overflow-hidden bg-black flex flex-col items-center justify-center p-6 scanline-container"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.7), rgba(0,10,40,0.8)), url(${IMAGES.background})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Background Floating Elements */}
      <BackgroundGlitch />
      
      {/* Matrix Rain Effect */}
      <MatrixRain />

      {/* Audio Player */}
      <AudioPlayer onAudioReady={handleAudioReady} />

      {/* Center Section - Logo */}
      <div className="z-20 flex flex-col items-center justify-center w-full max-w-4xl space-y-8 animate-[fadeInScale_1s_ease-out_forwards]">
        {/* Audio Spectrum - Above Logo */}
        <AudioSpectrum 
          audioContext={audioContext}
          analyser={analyser}
          audioElement={audioElement}
        />

        {/* Company Logo */}
        <div className="relative group">
          <div className="absolute inset-0 bg-cyan-500/10 blur-2xl rounded-full scale-150 animate-pulse"></div>
          <img 
            src={IMAGES.logo} 
            alt="Unifinity AI Logo" 
            className="relative w-48 md:w-64 lg:w-80 h-auto logo-glow object-contain transition-transform duration-500 hover:scale-105"
          />
        </div>
      </div>

      {/* Coming Soon Section - Bottom Aligned */}
      <div className="absolute bottom-24 z-20 w-full flex flex-col items-center justify-center animate-[fadeInScale_1s_ease-out_forwards]">
        <div className="text-center space-y-2 max-w-2xl">
          <h1 
            className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-[0.2em] text-cyan-400 glitch-text uppercase font-['Orbitron']"
            data-text="COMING SOON"
          >
            COMING SOON
          </h1>
          
          <div className="w-full max-w-md mx-auto h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
          
          <TerminalOutput />
        </div>
      </div>

      {/* Footer Section */}
      <footer className="absolute bottom-8 w-full flex flex-col items-center space-y-2 px-8">
        <p className="text-slate-500/60 font-mono text-[10px] md:text-xs tracking-widest uppercase">
          All Rights Reserved Unifinity AI 2026
        </p>
      </footer>

      {/* Contact Element */}
      <a 
        href="mailto:info@unifinitylab.com"
        className="fixed bottom-8 right-8 z-30 flex items-center space-y-2 opacity-60 hover:opacity-100 transition-all duration-300 group"
      >
        <div className="flex flex-col items-end">
          <span className="text-[10px] uppercase font-mono tracking-tighter text-cyan-800 group-hover:text-cyan-400">Direct Uplink</span>
          <span className="text-sm md:text-base font-mono text-cyan-600 group-hover:text-cyan-300 glitch-hover">
            info@unifinitylab.com
          </span>
        </div>
        <div className="ml-4 p-2 border border-cyan-900/50 rounded-sm group-hover:border-cyan-400 group-hover:shadow-[0_0_10px_rgba(34,211,238,0.5)] transition-all">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-cyan-800 group-hover:text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>
      </a>

      {/* Custom Styles for Components */}
      <style>{`
        @keyframes fadeInScale {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }

        .glitch-text {
          position: relative;
          animation: flicker ${glitchTimings.flicker}s infinite;
        }

        .glitch-text::before,
        .glitch-text::after {
          content: attr(data-text);
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          opacity: 0.8;
        }

        .glitch-text::before {
          animation: glitch ${glitchTimings.glitch1}s infinite linear alternate-reverse;
          color: #ff00c1;
          z-index: -1;
          animation-delay: ${glitchTimings.delay1}s;
        }

        .glitch-text::after {
          animation: glitch2 ${glitchTimings.glitch2}s infinite linear alternate;
          color: #00fff9;
          z-index: -2;
          animation-delay: ${glitchTimings.delay2}s;
        }

        h1.glitch-text {
          text-shadow: 0 0 20px rgba(34, 211, 238, 0.4);
        }
      `}</style>
    </main>
  );
};

export default App;
