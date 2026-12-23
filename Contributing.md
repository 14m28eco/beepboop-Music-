# Contributing to beepboop Music

Thanks for helping improve **beepboop Music**!

## Project Structure

- `index.html` — Main installable web app (UI, WebGL background, locked full-song library engine, Service Worker registration)
- `manifest.json` — Progressive Web App (PWA) manifest for Android/iOS home-screen install
- `sw.js` — Service Worker caching the app shell while bypassing live audio & API streams
- `Favicon.svg` & `favicon-32.png` — Browser tab, bookmark, and history icons
- `apple-touch-icon.png` — iOS Home Screen icon (`180x180`)
- `icon-192.png`, `icon-512.png`, `icon-512-maskable.png` — Android / PWA icons
- `og-preview.png` — Open Graph social link share preview banner (`1200x630`)
- `firestore.rules` — Optional Firebase Firestore security rules

## Guidelines

1. Keep `index.html` self-contained and compatible with static hosting (GitHub Pages, Netlify, Vercel, or Cloudflare Pages).
2. Only add **full-length** audio sources to the library vault (no 30-second preview-only endpoints).
3. Test any changes to `index.html` and `sw.js` on both desktop and mobile browsers before opening a pull request.
4. Keep `manifest.json` icon paths and `sw.js` `APP_SHELL` entries synchronized whenever files are added or renamed.
