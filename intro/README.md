# Profile intro

The animated intro in the profile README, built with [Remotion](https://remotion.dev).

```bash
npm install
npm run studio   # preview and edit
npm run render   # writes ../assets/intro.mp4
npm run webp     # writes ../assets/intro.webp from the mp4 (needs ffmpeg)
```

Needs Node 22.18 or newer. Scene timing lives in `src/timeline.ts`; the soundtrack is synthesised from
that same file by `scripts/gen-audio.mjs`, so sound stays in sync when you change it.

Set `REMOTION_BROWSER` to a Chrome path if Remotion cannot download its own.
