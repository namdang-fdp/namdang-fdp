// Shared by the video and scripts/gen-audio.mjs, so sound always follows picture.
export const FPS = 30;
export const SLIDE = 16; // frames a workspace switch takes

export const WORKSPACES = [
  {id: 'whoami', start: 0},
  {id: 'stack', start: 112},
  {id: 'projects', start: 246},
  {id: 'open source', start: 362},
  {id: 'say hi', start: 500},
] as const;

export const DURATION = 608;

// Frames (relative to their workspace) at which a window pops open.
export const OPENS = {
  whoami: [4, 30],
  stack: [0, 26, 50],
  projects: [0, 34],
  openSource: [0, 24, 46, 68],
  outro: [0],
};

export const TYPING = {
  whoami: {text: 'whoami', from: 12, per: 2},
  outro: {text: 'cat principles.txt', from: 14, per: 1},
};
