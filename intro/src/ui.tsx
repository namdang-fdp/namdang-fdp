import React from 'react';
import {interpolate, interpolateColors, useCurrentFrame} from 'remotion';
import {theme} from './theme';

const {colors, ease} = theme;

export const tween = (
  frame: number,
  from: number,
  to: number,
  a = 0,
  b = 1,
  easing: (n: number) => number = ease.out,
) =>
  interpolate(frame, [from, to], [a, b], {
    easing,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

export type Rect = [x: number, y: number, w: number, h: number];

// A tiled window. `tiles` lists the rect it retiles to, and when.
export const Win: React.FC<{
  open: number;
  tiles: {at: number; rect: Rect}[];
  focus: [number, number][];
  children: React.ReactNode;
  padding?: number;
}> = ({open, tiles, focus, children, padding = 44}) => {
  const f = useCurrentFrame();
  if (f < open) return null;

  let rect = tiles[0].rect;
  for (const t of tiles.slice(1)) {
    const p = tween(f, t.at, t.at + 18);
    rect = rect.map((v, i) => v + (t.rect[i] - v) * p) as Rect;
  }
  const active = Math.max(
    ...focus.map(([a, b]) => Math.min(tween(f, a, a + 6), 1 - tween(f, b, b + 6))),
  );
  return (
    <div
      style={{
        position: 'absolute',
        left: rect[0],
        top: rect[1],
        width: rect[2],
        height: rect[3],
        padding,
        boxSizing: 'border-box',
        overflow: 'hidden',
        borderRadius: 22,
        background: colors.window,
        border: `3px solid ${interpolateColors(active, [0, 1], [colors.line, colors.hero])}`,
        opacity: tween(f, open, open + 7),
        scale: String(tween(f, open, open + 16, 0.84, 1, ease.pop)),
      }}
    >
      {children}
    </div>
  );
};

export const Rise: React.FC<{
  at: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({at, children, style}) => {
  const f = useCurrentFrame();
  return (
    <div
      style={{
        opacity: tween(f, at, at + 10),
        translate: `0px ${tween(f, at, at + 18, 34, 0)}px`,
        scale: String(tween(f, at, at + 18, 0.95, 1)),
        transformOrigin: 'left center',
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const Prompt: React.FC<{text: string; from: number; per: number; size?: number}> = ({
  text,
  from,
  per,
  size = 38,
}) => {
  const f = useCurrentFrame();
  const n = Math.max(0, Math.min(text.length, Math.floor((f - from) / per)));
  const typing = n < text.length;
  return (
    <div style={{fontFamily: theme.mono, fontSize: size, color: colors.text, whiteSpace: 'pre'}}>
      <span style={{color: colors.warm}}>~ ❯ </span>
      {text.slice(0, n)}
      <span
        style={{
          display: 'inline-block',
          width: size * 0.55,
          height: size * 1.05,
          verticalAlign: 'text-bottom',
          background: colors.text,
          opacity: typing ? 1 : 0,
        }}
      />
    </div>
  );
};

export type IconData = {path: string; title: string};

export const Tech: React.FC<{icon?: IconData; label: string; at: number; size?: number}> = ({
  icon,
  label,
  at,
  size = 36,
}) => (
  <Rise at={at} style={{display: 'flex', alignItems: 'center', gap: 18}}>
    {icon ? (
      <svg viewBox="0 0 24 24" width={size * 1.15} height={size * 1.15} fill={colors.dim}>
        <path d={icon.path} />
      </svg>
    ) : null}
    <span style={{fontSize: size, fontWeight: 500, color: colors.text, whiteSpace: 'nowrap'}}>
      {label}
    </span>
  </Rise>
);
