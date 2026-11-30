# One trip, three systems (explainer video)

A 1 min 56 s, 1080p motion-graphics video: Mumbai → Dubai → Palm Jumeirah, with the Go code behind each step.
Every frame is drawn by `trip.html` from a timestamp, so the video is reproducible and easy to edit.

- **Preview:** open `trip.html` in Chrome. Space pauses, ← / → seek 5 s, `trip.html?t=60` starts at 60 s.
- **Edit text:** captions are in the `CAPS` array, scene timings in `SCENES`, and the photo card in `HOST`.
- **Render:** `node render.cjs` writes `out/one-trip-three-systems.mp4`. `node render.cjs --stills 20,40` writes PNG frames for a quick check.
  Set `PPTR` (path to `puppeteer-core`), `FFMPEG` (path to an ffmpeg with libx264) and, if needed, `CHROME`.
- **Assets:** `assets/razi.jpg` and `assets/razi-full.jpg` (your photo), plus JetBrains Mono.

The video has no audio track. Captions carry the story, so it works muted (LinkedIn and Instagram autoplay muted).
To add your voice, record `NARRATION.md` and mux it in:

```
ffmpeg -i out/one-trip-three-systems.mp4 -i voice.m4a -c:v copy -c:a aac -shortest out/with-voice.mp4
```
