// Synthesises the soundtrack from the same timeline the video uses. No samples, no licences.
// Needs Node 22.18+ (imports TypeScript directly).
import {writeFileSync} from 'node:fs';
import {DURATION, FPS, OPENS, TYPING, WORKSPACES} from '../src/timeline.ts';

const SR = 48000;
const total = Math.round((DURATION / FPS) * SR);
const mix = new Float64Array(total);

let seed = 7;
const noise = () => {
  seed = (seed * 16807) % 2147483647;
  return (seed / 2147483647) * 2 - 1;
};

const add = (frame, seconds, gain, fn) => {
  const at = Math.round((frame / FPS) * SR);
  const n = Math.round(seconds * SR);
  for (let i = 0; i < n && at + i < total; i++) {
    if (at + i >= 0) mix[at + i] += gain * fn(i / SR, i / n);
  }
};

const key = (frame) =>
  add(frame, 0.04, 0.16, (t) => (noise() * 0.6 + Math.sin(2 * Math.PI * 1900 * t)) * Math.exp(-t * 170));

const pop = (frame, pitch) => {
  let phase = 0;
  add(frame, 0.32, 0.3, (t) => {
    phase += (2 * Math.PI * pitch * (1 + 0.7 * Math.exp(-t * 45))) / SR;
    return Math.sin(phase) * Math.exp(-t * 15) * Math.min(1, t * 400);
  });
};

const whoosh = (frame) => {
  let low = 0;
  add(frame, 0.5, 0.8, (_, p) => {
    low += (noise() - low) * (0.02 + 0.14 * Math.sin(Math.PI * p));
    return low * Math.sin(Math.PI * p) ** 2;
  });
};

const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);
const CHORDS = [
  [45, 57, 60, 64, 71],
  [41, 57, 60, 65, 67],
  [48, 55, 60, 64, 71],
  [43, 55, 59, 62, 69],
  [45, 57, 60, 64, 71],
];

WORKSPACES.forEach((w, i) => {
  const end = WORKSPACES[i + 1]?.start ?? DURATION;
  const seconds = (end - w.start) / FPS + 0.6;
  for (const note of CHORDS[i]) {
    add(w.start, seconds, 0.045, (t) => {
      const env = Math.min(1, t / 0.5) * Math.min(1, Math.max(0, (seconds - t) / 0.6));
      const f = hz(note);
      return env * (Math.sin(2 * Math.PI * f * t) + 0.6 * Math.sin(2 * Math.PI * f * 1.004 * t));
    });
  }
  // Plucked arpeggio, eighth notes at 120 BPM.
  for (let k = 0; w.start + k * 7.5 < end - 4; k++) {
    const f = hz(CHORDS[i][1 + ((k * 3) % 4)] + 12);
    add(w.start + k * 7.5, 0.5, 0.07, (t) => Math.sin(2 * Math.PI * f * t) * Math.exp(-t * 9) * Math.min(1, t * 300));
  }
  if (i > 0) whoosh(w.start - 2);
});
whoosh(DURATION - 18);

Object.values(OPENS).forEach((opens, i) => {
  opens.forEach((o, j) => pop(WORKSPACES[i].start + o + (o === 0 ? 6 : 0), hz(CHORDS[i][1 + (j % 4)])));
});
for (const [i, t] of [[0, TYPING.whoami], [4, TYPING.outro]]) {
  for (let c = 0; c < t.text.length; c++) key(WORKSPACES[i].start + t.from + (c + 1) * t.per);
}

const fade = 0.35 * SR;
const pcm = Buffer.alloc(44 + total * 2);
pcm.write('RIFF', 0);
pcm.writeUInt32LE(36 + total * 2, 4);
pcm.write('WAVEfmt ', 8);
pcm.writeUInt32LE(16, 16);
pcm.writeUInt16LE(1, 20);
pcm.writeUInt16LE(1, 22);
pcm.writeUInt32LE(SR, 24);
pcm.writeUInt32LE(SR * 2, 28);
pcm.writeUInt16LE(2, 32);
pcm.writeUInt16LE(16, 34);
pcm.write('data', 36);
pcm.writeUInt32LE(total * 2, 40);
for (let i = 0; i < total; i++) {
  const edge = Math.min(1, (total - i) / fade);
  pcm.writeInt16LE(Math.round(Math.tanh(mix[i] * 2.7) * 0.86 * edge * 32767), 44 + i * 2);
}
writeFileSync(new URL('../public/mix.wav', import.meta.url), pcm);
