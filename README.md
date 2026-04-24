# VlogRoute Chrome Extension

A Manifest V3 Chrome extension that injects a **Map this Vlog** button into the YouTube watch page. Clicking it opens [VlogRoute](https://vlogroute.com) with the current video URL, so you can map the route shown in the vlog.

## Features

- Native-looking pill button injected into the YouTube action bar
- Handles YouTube's SPA navigation (`yt-navigate-finish`) — works when switching videos without a full reload
- Lightweight: vanilla JS + CSS, no background worker, no external dependencies

## Install (developer mode)

1. Clone or download this repo.
2. Open `chrome://extensions` and enable **Developer mode**.
3. Click **Load unpacked** and select this folder.
4. Visit any YouTube watch page — the **Map this Vlog** button appears in the action row under the video.

## How it works

On click, the extension opens:

```
https://vlogroute.com/app?url=<ENCODED_VIDEO_URL>&autoStart=true
```

## Files

- `manifest.json` — MV3 manifest
- `content.js` — injects the button and re-runs on SPA navigation
- `styles.css` — pill-shaped teal button styling
- `icon16.png` / `icon48.png` / `icon128.png` — extension icons
