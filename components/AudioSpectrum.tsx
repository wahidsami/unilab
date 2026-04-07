import React, { useEffect, useRef } from 'react';

interface AudioSpectrumProps {
  audioContext: AudioContext | null;
  analyser: AnalyserNode | null;
  audioElement: HTMLAudioElement | null;
}

const AudioSpectrum: React.FC<AudioSpectrumProps> = ({ audioContext, analyser, audioElement }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>();

  useEffect(() => {
    if (!analyser || !canvasRef.current || !audioElement) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = 400;
      canvas.height = 80;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const draw = () => {
      if (!audioElement.paused && audioContext?.state === 'running') {
        animationFrameRef.current = requestAnimationFrame(draw);
      }

      analyser.getByteFrequencyData(dataArray);

      // Clear canvas
      ctx.fillStyle = 'rgba(0, 0, 0, 0)';
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw spectrum bars
      const barCount = 32;
      const barWidth = canvas.width / barCount;
      const barSpacing = 2;

      for (let i = 0; i < barCount; i++) {
        const dataIndex = Math.floor((i / barCount) * bufferLength);
        const barHeight = (dataArray[dataIndex] / 255) * canvas.height * 0.8;

        // Create gradient for each bar
        const gradient = ctx.createLinearGradient(
          i * barWidth,
          canvas.height,
          i * barWidth,
          canvas.height - barHeight
        );

        // Futuristic cyan-to-magenta gradient
        const hue = 180 + (i / barCount) * 60; // Cyan to magenta range
        gradient.addColorStop(0, `hsla(${hue}, 100%, 50%, 0.8)`);
        gradient.addColorStop(0.5, `hsla(${hue + 30}, 100%, 60%, 0.6)`);
        gradient.addColorStop(1, `hsla(${hue + 60}, 100%, 70%, 0.4)`);

        // Draw bar with rounded top
        const x = i * barWidth + barSpacing;
        const y = canvas.height - barHeight;
        const width = barWidth - barSpacing * 2;

        ctx.fillStyle = gradient;
        ctx.beginPath();
        // Use manual rounded rectangle for better browser support
        const radius = 2;
        ctx.moveTo(x + radius, y);
        ctx.lineTo(x + width - radius, y);
        ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
        ctx.lineTo(x + width, y + barHeight);
        ctx.lineTo(x, y + barHeight);
        ctx.lineTo(x, y + radius);
        ctx.quadraticCurveTo(x, y, x + radius, y);
        ctx.closePath();
        ctx.fill();

        // Add glow effect
        ctx.shadowBlur = 10;
        ctx.shadowColor = `hsla(${hue}, 100%, 50%, 0.6)`;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Draw connecting lines between bars (futuristic grid effect)
        if (i > 0 && barHeight > 5) {
          const prevDataIndex = Math.floor(((i - 1) / barCount) * bufferLength);
          const prevBarHeight = (dataArray[prevDataIndex] / 255) * canvas.height * 0.8;
          const prevY = canvas.height - prevBarHeight;
          const prevX = (i - 1) * barWidth + (barWidth - barSpacing * 2) / 2;

          ctx.strokeStyle = `rgba(34, 211, 238, 0.3)`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(prevX, prevY);
          ctx.lineTo(x + (barWidth - barSpacing * 2) / 2, y);
          ctx.stroke();
        }
      }

      // Draw scanline effect
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.1)';
      ctx.lineWidth = 1;
      for (let i = 0; i < canvas.height; i += 4) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(canvas.width, i);
        ctx.stroke();
      }
    };

    // Start animation if audio is playing
    if (!audioElement.paused && audioContext?.state === 'running') {
      draw();
    }

    // Listen for play/pause events
    const handlePlay = () => {
      if (audioContext?.state === 'suspended') {
        audioContext.resume();
      }
      draw();
    };

    const handlePause = () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      // Clear canvas when paused
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };

    audioElement.addEventListener('play', handlePlay);
    audioElement.addEventListener('pause', handlePause);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      audioElement.removeEventListener('play', handlePlay);
      audioElement.removeEventListener('pause', handlePause);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [analyser, audioContext, audioElement]);

  return (
    <div className="relative w-full max-w-md mx-auto mb-4">
      {/* Futuristic frame */}
      <div className="absolute inset-0 border border-cyan-500/30 rounded-sm">
        <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-cyan-400"></div>
        <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-cyan-400"></div>
        <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-cyan-400"></div>
        <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-cyan-400"></div>
      </div>
      
      {/* Glow effect */}
      <div className="absolute inset-0 bg-cyan-500/5 rounded-sm blur-sm"></div>
      
      <canvas
        ref={canvasRef}
        className="relative w-full h-20 rounded-sm"
        style={{
          background: 'linear-gradient(to bottom, rgba(0, 0, 0, 0.3), rgba(0, 10, 40, 0.2))',
        }}
      />
      
      {/* Label */}
      <div className="absolute -top-5 left-0 text-[8px] font-mono text-cyan-500/60 uppercase tracking-widest">
        Audio Spectrum
      </div>
    </div>
  );
};

export default AudioSpectrum;
