import React from 'react';
import {interpolateColors, random, useCurrentFrame} from 'remotion';
import {theme} from './theme';
import {OPENS} from './timeline';
import {Rect, Rise, tween, Win} from './ui';

const {colors} = theme;

const Diff: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  const rows: [string, number][] = [
    [' ', 190],
    ['-', 260],
    ['+', 230],
    ['+', 150],
    [' ', 210],
  ];
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 15}}>
      {rows.map(([sign, w], i) => (
        <div key={i} style={{display: 'flex', alignItems: 'center', gap: 16, height: 26}}>
          <span
            style={{
              fontFamily: theme.mono,
              fontWeight: 700,
              fontSize: 32,
              width: 20,
              color: sign === '-' ? colors.warm : colors.text,
            }}
          >
            {sign}
          </span>
          <div
            style={{
              height: 16,
              borderRadius: 8,
              width: tween(f, at + i * 4, at + 14 + i * 4, 0, w),
              background: sign === '-' ? colors.warm : sign === '+' ? colors.text : colors.line,
            }}
          />
        </div>
      ))}
    </div>
  );
};

const Ports: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  const kill = tween(f, at + 18, at + 28);
  return (
    <div style={{fontFamily: theme.mono, fontSize: 34, lineHeight: '56px'}}>
      {[':5432 postgres', ':3000 node', ':6379 redis'].map((p, i) => {
        const hit = i === 1 ? kill : 0;
        return (
          <Rise key={p} at={at + i * 4} style={{position: 'relative', width: 'max-content'}}>
            <span style={{color: interpolateColors(hit, [0, 1], [colors.dim, colors.warm])}}>{p}</span>
            <div
              style={{
                position: 'absolute',
                left: -6,
                top: 27,
                height: 5,
                borderRadius: 3,
                width: `calc(${hit * 100}% + ${hit * 12}px)`,
                background: colors.warm,
              }}
            />
          </Rise>
        );
      })}
    </div>
  );
};

const Heatmap: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  return (
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(9, 25px)', gap: 8}}>
      {Array.from({length: 45}, (_, i) => {
        const col = i % 9;
        const row = Math.floor(i / 9);
        const level = random(`day-${i}`) ** 1.4;
        const p = tween(f, at + col * 2 + row, at + col * 2 + row + 10);
        return (
          <div
            key={i}
            style={{
              width: 25,
              height: 25,
              borderRadius: 6,
              scale: String(0.5 + 0.5 * p),
              background: interpolateColors(level * p, [0, 1], [colors.line, colors.warm]),
            }}
          />
        );
      })}
    </div>
  );
};

// A miniature of the same desktop: notch on top, windows tiling below.
const Desktop: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  const split = tween(f, at + 10, at + 26);
  const pane = {position: 'absolute', borderRadius: 9, background: colors.line} as const;
  return (
    <div
      style={{
        position: 'relative',
        width: 300,
        height: 188,
        borderRadius: 16,
        border: `3px solid ${colors.dim}`,
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          translate: '-50% 0px',
          width: tween(f, at + 4, at + 20, 40, 120),
          height: 22,
          borderRadius: '0 0 12px 12px',
          background: colors.warm,
        }}
      />
      <div style={{...pane, left: 12, top: 34, height: 136, width: 270 - 139 * split}} />
      <div style={{...pane, left: 155, top: 34, height: 136, width: 127, opacity: split}} />
    </div>
  );
};

const ITEMS: {name: string; what: string; Visual: React.FC<{at: number}>}[] = [
  {name: 'WHY', what: 'Review what your coding agent wrote', Visual: Diff},
  {name: 'PortBeacon', what: 'Find what holds a port, and stop it', Visual: Ports},
  {name: 'Inkdot', what: 'Fast, minimal notes and todos', Visual: Heatmap},
  {name: 'caelestia-mystic', what: 'My Hyprland desktop, as dotfiles', Visual: Desktop},
];

const RECTS: Rect[] = [
  [24, 88, 764, 382],
  [812, 88, 764, 382],
  [24, 494, 764, 382],
  [812, 494, 764, 382],
];

const [, P2, P3, P4] = OPENS.openSource;
const TILES: {at: number; rect: Rect}[][] = [
  [
    {at: 0, rect: [24, 88, 1552, 788]},
    {at: P2, rect: [24, 88, 764, 788]},
    {at: P3, rect: RECTS[0]},
  ],
  [
    {at: 0, rect: [812, 88, 764, 788]},
    {at: P4, rect: RECTS[1]},
  ],
  [{at: 0, rect: RECTS[2]}],
  [{at: 0, rect: RECTS[3]}],
];

export const OpenSource: React.FC = () => (
  <>
    {ITEMS.map(({name, what, Visual}, i) => {
      const open = OPENS.openSource[i];
      const at = i === 0 ? -4 : open + 3;
      return (
        <Win
          key={name}
          open={i === 0 ? -20 : open}
          tiles={TILES[i]}
          focus={[[i === 0 ? -20 : open, OPENS.openSource[i + 1] ?? 999]]}
          padding={42}
        >
          <Rise at={at}>
            <div
              style={{
                fontSize: name.length > 12 ? 70 : 84,
                fontWeight: 700,
                letterSpacing: -2.5,
                lineHeight: '84px',
                whiteSpace: 'nowrap',
              }}
            >
              {name}
            </div>
          </Rise>
          <Rise at={at + 4} style={{position: 'absolute', left: 42, top: 150, width: 320}}>
            <div style={{fontSize: 38, lineHeight: 1.35, color: colors.dim}}>{what}</div>
          </Rise>
          <div style={{position: 'absolute', left: 410, top: 156}}>
            <Visual at={at + 8} />
          </div>
        </Win>
      );
    })}
  </>
);
