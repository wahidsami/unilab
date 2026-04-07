# Deployment Guide

## Production Build

The production build has been created in the `dist` folder. This folder contains all the optimized files ready for deployment.

## Build Output

- **dist/index.html** - Main HTML file
- **dist/assets/** - Optimized JavaScript bundles
- **dist/bg.jpg** - Background image
- **dist/logo.png** - Logo image

## Important: Audio File

⚠️ **Make sure to add `bgmusic.mp3` to the `public` folder before building**, or manually copy it to the `dist` folder after building.

The audio file should be located at: `dist/bgmusic.mp3`

## Deployment Options

### Option 1: Static Hosting (Recommended)

Deploy the `dist` folder to any static hosting service:

#### Vercel
```bash
npm install -g vercel
vercel --prod
```

#### Netlify
1. Drag and drop the `dist` folder to [Netlify Drop](https://app.netlify.com/drop)
2. Or use Netlify CLI:
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

#### GitHub Pages
1. Push the `dist` folder contents to a `gh-pages` branch
2. Enable GitHub Pages in repository settings

#### Other Static Hosts
- **Cloudflare Pages**: Connect your repo and set build output to `dist`
- **AWS S3 + CloudFront**: Upload `dist` folder to S3 bucket
- **Firebase Hosting**: Use `firebase deploy`
- **Surge.sh**: `surge dist`

### Option 2: Traditional Web Server

Upload the contents of the `dist` folder to your web server's public directory (e.g., `public_html`, `www`, `htdocs`).

## Build Commands

```bash
# Development
npm run dev

# Production Build
npm run build

# Preview Production Build Locally
npm run preview
```

## Pre-Deployment Checklist

- [ ] Audio file `bgmusic.mp3` is in `public` folder (will be copied to `dist`)
- [ ] All images are in `public` folder
- [ ] Test the production build locally: `npm run preview`
- [ ] Verify all features work (audio, animations, glitch effects)
- [ ] Check responsive design on mobile devices
- [ ] Test audio playback on different browsers

## File Structure

```
dist/
├── index.html          # Main HTML file
├── bg.jpg             # Background image
├── logo.png           # Logo
├── bgmusic.mp3        # Background music (add this!)
└── assets/
    ├── index-*.js      # Main application bundle
    └── react-vendor-*.js  # React libraries bundle
```

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

The production build is optimized with:
- Code splitting (React vendor bundle separated)
- Minification and compression
- Optimized asset organization
- Gzip compression ready

**Bundle Sizes:**
- React Vendor: ~11.79 kB (gzipped: 4.21 kB)
- Main Bundle: ~200.24 kB (gzipped: 63.01 kB)
- Total: ~212 kB (gzipped: ~67 kB)

## Troubleshooting

### Audio not playing
- Ensure `bgmusic.mp3` is in the `dist` folder
- Check browser console for errors
- Verify file path is `/bgmusic.mp3` (root of dist folder)

### Images not loading
- Verify `bg.jpg` and `logo.png` are in the `dist` folder
- Check file paths in browser console

### Build errors
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Clear Vite cache: `rm -rf node_modules/.vite`
