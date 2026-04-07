# Unifinity AI - Coming Soon Page

A futuristic, cyberpunk-styled coming soon page with glitch effects, matrix rain, audio spectrum visualizer, and background music.

## Features

- 🎨 Futuristic cyberpunk design with glitch effects
- 🌧️ Matrix rain animation (0s and 1s)
- 🎵 Background music with audio spectrum visualizer
- 🎛️ Interactive audio controls
- 📱 Responsive design
- ⚡ Optimized production build

## Run Locally

**Prerequisites:** Node.js

1. Install dependencies:
   ```bash
   npm install
   ```

2. Add your audio file:
   - Place `bgmusic.mp3` in the `public` folder

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open http://localhost:3000 in your browser

## Build for Production

```bash
npm run build
```

The production build will be created in the `dist` folder. See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment instructions.

## Preview Production Build

```bash
npm run preview
```

## Project Structure

```
├── public/
│   ├── bg.jpg          # Background image
│   ├── logo.png        # Logo
│   └── bgmusic.mp3     # Background music (add this!)
├── components/
│   ├── AudioPlayer.tsx      # Audio controls
│   ├── AudioSpectrum.tsx     # Spectrum visualizer
│   ├── BackgroundGlitch.tsx # Glitch effects
│   ├── MatrixRain.tsx       # Matrix rain effect
│   └── TerminalOutput.tsx   # Terminal animation
├── dist/               # Production build (generated)
└── src/
    ├── App.tsx         # Main app component
    └── constants.ts    # App constants
```

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for complete deployment guide.

Quick deploy options:
- **Vercel**: `vercel --prod`
- **Netlify**: Drag `dist` folder to Netlify Drop
- **GitHub Pages**: Deploy `dist` folder contents

## Technologies

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Web Audio API
