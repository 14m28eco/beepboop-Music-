# beepboop Music

A fast, installable Progressive Web App (PWA) music station with full-length streaming, synced lyrics, dark iridescent liquid glass UI, and offline app-shell caching.



## Features

- **Full-Length Music Vault** — Resilient multi-source search & stream recovery across JioSaavn mirrors, Audius discovery nodes, and Internet Archive.
- **Synced Lyrics** — Live time-synced lyrics via LRCLIB and Lyrics.ovh fallback.
- **Installable Mobile App (PWA)** — Add directly to Android or iOS home screen with standalone display, custom app icons, and browser history favicon.
- **Offline App-Shell Caching** — Powered by `sw.js` while leaving live audio streams and search APIs uncached for reliable playback.
- **Rich Link Previews** — Open Graph and Twitter Card metadata backed by `og-preview.png`.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Main application connected to manifest, icons, OG tags, and Service Worker |
| `manifest.json` | Web App Manifest for mobile installability & shortcuts |
| `sw.js` | Service Worker for fast loading & offline app shell |
| `Favicon.svg` | Scalable vector icon for modern browsers & history |
| `favicon-32.png` | `32x32` PNG favicon fallback |
| `apple-touch-icon.png` | `180x180` iOS Home Screen icon |
| `icon-192.png` | `192x192` Android / PWA icon |
| `icon-512.png` | `512x512` high-resolution PWA icon |
| `icon-512-maskable.png` | `512x512` maskable icon with safe-zone padding |
| `og-preview.png` | `1200x630` link share preview image |
| `firestore.rules` | Optional least-privilege Firestore rules |
| `CONTRIBUTING.md` | Contribution & maintenance guidelines |
| `LICENSE` | MIT License |

## Install on Mobile

1. Host all files together on HTTPS (GitHub Pages, Netlify, Vercel, or Cloudflare Pages).
2. Open your site URL on **Android (Chrome)** → tap **⋮ → Add to Home screen / Install app**.
3. Open on **iPhone (Safari)** → tap **Share → Add to Home Screen**.
