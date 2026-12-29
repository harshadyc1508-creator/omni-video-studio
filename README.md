# Omni Studio — Mobile AI Video Maker (PWA)

A mobile-first Progressive Web App (PWA) for generating AI videos directly from your Android phone using the **Gemini API** (`gemini-omni-1.2-flash`).

## Features
- **Text → Video** & **Photo → Video** (supports Start frame and optional End frame transitions)
- **AI Prompt Polish** powered by `gemini-helium`
- **Reels/Shorts ready** (`9:16` & `16:9`, `360p` / `720p` / `1080p` / `4k`, `3s–15s` duration)
- **Multi-turn Edit / Extend** via `previous_interaction_id`
- **Local Video Library** saved in IndexedDB (download or native Android Share)
- **Hindi & English** toggle
- **Privacy-first**: Your Gemini API key is stored only in your browser's `localStorage` and calls `https://generativelanguage.googleapis.com/v1beta/interactions` directly.

## Files
- `index.html` — Mobile-first app shell
- `styles.css` — Dark cinema UI theme
- `app.js` — Gemini Interactions API integration, IndexedDB storage, i18n
- `manifest.json` — PWA manifest for Android Chrome *Add to Home screen*
- `sw.js` — Service worker (caches app shell only; never intercepts API requests)
- `icon.svg` — Vector app icon

## How to Use on Android
1. Host this folder on any HTTPS static host (GitHub Pages, Netlify, Vercel, Cloudflare Pages, etc.).
2. Open the HTTPS URL in **Chrome on Android**.
3. Tap **API Key** in the top-right corner and paste your Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey).
4. Tap **Install** (or Chrome menu `⋮` → **Add to Home screen**) to use it like an Android app.
