/**
 * Writes public/bgmusic.wav — short ambient loop so the app has a valid source
 * when OGG/MP3 are missing. For production, prefer OGG (smaller, royalty-free):
 *   ffmpeg -y -i public/bgmusic.wav -c:a libvorbis -q:a 5 public/bgmusic.ogg
 * Or export bgmusic.ogg / bgmusic.mp3 from your DAW and drop into public/.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, '..', 'public');
const outFile = path.join(outDir, 'bgmusic.wav');

const sampleRate = 22050;
const durationSec = 2.5;
const numSamples = Math.floor(sampleRate * durationSec);
const dataSize = numSamples * 2;
const buf = Buffer.alloc(44 + dataSize);

buf.write('RIFF', 0);
buf.writeUInt32LE(36 + dataSize, 4);
buf.write('WAVE', 8);
buf.write('fmt ', 12);
buf.writeUInt32LE(16, 16);
buf.writeUInt16LE(1, 20);
buf.writeUInt16LE(1, 22);
buf.writeUInt32LE(sampleRate, 24);
buf.writeUInt32LE(sampleRate * 2, 28);
buf.writeUInt16LE(2, 32);
buf.writeUInt16LE(16, 34);
buf.write('data', 36);
buf.writeUInt32LE(dataSize, 40);

const vol = 0.12;
for (let i = 0; i < numSamples; i++) {
  const t = i / sampleRate;
  const env = Math.sin((Math.PI * i) / numSamples);
  const a =
    Math.sin(2 * Math.PI * 98 * t) * 0.5 +
    Math.sin(2 * Math.PI * 147 * t) * 0.35 +
    Math.sin(2 * Math.PI * 196 * t) * 0.15;
  const s = Math.max(-1, Math.min(1, a * env * vol));
  buf.writeInt16LE(Math.round(s * 32767), 44 + i * 2);
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, buf);
console.log('Wrote', outFile);
