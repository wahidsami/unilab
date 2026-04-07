import React, { useState, useRef, useEffect, useCallback } from 'react';

interface AudioPlayerProps {
  onAudioReady: (audioContext: AudioContext, analyser: AnalyserNode, audioElement: HTMLAudioElement) => void;
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({ onAudioReady }) => {
  /** User wants sound on — default ON; toggle and click-to-start respect this */
  const [audioEnabled, setAudioEnabled] = useState(true);
  const audioEnabledRef = useRef(true);
  const [volume, setVolume] = useState(0.5);
  const audioRef = useRef<HTMLAudioElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const graphConnectedRef = useRef(false);
  const autoplayAttemptedRef = useRef(false);
  const initAudioFnRef = useRef<(() => Promise<void>) | null>(null);

  useEffect(() => {
    audioEnabledRef.current = audioEnabled;
  }, [audioEnabled]);

  const unlockPlayback = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || !audioEnabledRef.current) return;

    await initAudioFnRef.current?.();

    const ctx = audioContextRef.current;
    // Must run on user gesture: element can be !paused while AudioContext is still suspended (no audible output)
    if (ctx?.state === 'suspended') {
      await ctx.resume().catch(() => {});
    }

    if (audio.paused) {
      try {
        await audio.play();
      } catch {
        // Autoplay policy; next gesture retries
      }
    }
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const initAudio = async () => {
      if (graphConnectedRef.current) return;
      try {
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        const analyser = audioContext.createAnalyser();
        const source = audioContext.createMediaElementSource(audio);

        analyser.fftSize = 256;
        source.connect(analyser);
        analyser.connect(audioContext.destination);

        audioContextRef.current = audioContext;
        analyserRef.current = analyser;
        graphConnectedRef.current = true;
        onAudioReady(audioContext, analyser, audio);
      } catch (error) {
        console.error('Error initializing audio:', error);
      }
    };

    initAudioFnRef.current = initAudio;

    const handleLoadedData = async () => {
      await initAudio();
      if (autoplayAttemptedRef.current) return;
      autoplayAttemptedRef.current = true;
      if (audioEnabledRef.current) {
        await unlockPlayback();
      }
    };

    audio.addEventListener('loadeddata', handleLoadedData);
    if (audio.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
      void handleLoadedData();
    }
    audio.loop = true;

    const handleEnded = () => {
      if (!audio.paused) {
        audio.currentTime = 0;
        audio.play().catch(() => {});
      }
    };
    audio.addEventListener('ended', handleEnded);

    return () => {
      initAudioFnRef.current = null;
      audio.removeEventListener('loadeddata', handleLoadedData);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [onAudioReady, unlockPlayback]);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) audio.volume = volume;
  }, [volume]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    const next = !audioEnabled;
    setAudioEnabled(next);
    audioEnabledRef.current = next;

    if (!next) {
      audio.pause();
      return;
    }

    if (audioContextRef.current?.state === 'suspended') {
      await audioContextRef.current.resume().catch(() => {});
    }
    try {
      await audio.play();
    } catch (error) {
      if (error instanceof DOMException && error.name === 'NotSupportedError') {
        return;
      }
      console.error('Error playing audio:', error);
    }
  };

  // Any click / tap / pointer on the page starts audio when enabled (browser autoplay unlock)
  useEffect(() => {
    const onUserActivate = (e: Event) => {
      const el = e.target;
      if (el instanceof Element && el.closest('[data-music-toggle]')) {
        return;
      }
      if (!audioEnabledRef.current) return;
      if (!audioRef.current) return;
      // Do not skip when audio.paused is false — resume AudioContext so sound actually starts
      void unlockPlayback();
    };

    const opts = { capture: true, passive: true } as const;
    const types = ['pointerdown', 'mousedown', 'click', 'touchend'] as const;

    types.forEach((t) => {
      document.addEventListener(t, onUserActivate, opts);
      window.addEventListener(t, onUserActivate, opts);
    });

    return () => {
      types.forEach((t) => {
        document.removeEventListener(t, onUserActivate, opts);
        window.removeEventListener(t, onUserActivate, opts);
      });
    };
  }, [unlockPlayback]);

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  const switchOn = audioEnabled;

  return (
    <div className="fixed top-6 right-6 z-30 flex items-center space-x-4">
      <div className="relative">
        <button
          type="button"
          data-music-toggle
          onClick={(e) => {
            e.stopPropagation();
            void togglePlay();
          }}
          className={`relative w-16 h-8 rounded-full transition-all duration-300 ${
            switchOn
              ? 'bg-cyan-500/30 shadow-[0_0_20px_rgba(34,211,238,0.5)]'
              : 'bg-slate-800/50 border border-cyan-900/50'
          }`}
        >
          <div
            className={`absolute top-1 left-1 w-6 h-6 rounded-full transition-all duration-300 ${
              switchOn
                ? 'translate-x-8 bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]'
                : 'translate-x-0 bg-slate-600'
            }`}
          />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className={`text-[8px] font-mono ${switchOn ? 'text-cyan-400' : 'text-slate-500'}`}>
              {switchOn ? 'ON' : 'OFF'}
            </span>
          </div>
        </button>
        <div
          className={`absolute inset-0 rounded-full pointer-events-none transition-opacity duration-300 ${
            switchOn ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="absolute inset-0 border border-cyan-400/50 rounded-full animate-pulse" />
        </div>
      </div>

      <div className="flex items-center space-x-2 opacity-60 hover:opacity-100 transition-opacity">
        <svg className="w-4 h-4 text-cyan-600" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.617.793L4.383 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.383l4.617-3.793a1 1 0 011.383.07zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828 1 1 0 010-1.415z"
            clipRule="evenodd"
          />
        </svg>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={handleVolumeChange}
          className="w-20 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
        />
      </div>

      <audio ref={audioRef} loop preload="auto" autoPlay playsInline>
        <source src="/bgmusic.ogg" type="audio/ogg; codecs=vorbis" />
        <source src="/bgmusic.mp3" type="audio/mpeg" />
        <source src="/bgmusic.wav" type="audio/wav" />
      </audio>
    </div>
  );
};

export default AudioPlayer;
