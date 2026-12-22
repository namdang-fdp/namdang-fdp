import React from 'react';
import {Audio} from '@remotion/media';
import {AbsoluteFill, interpolateColors, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {siArchlinux} from 'simple-icons';
import {OpenSource} from './OpenSource';
import {Outro} from './Outro';
import {Projects} from './Projects';
import {Stack} from './Stack';
import {theme} from './theme';
import {DURATION, SLIDE, WORKSPACES} from './timeline';
import {tween} from './ui';
import {Whoami} from './Whoami';

const {colors, ease} = theme;
const SCENES = [Whoami, Stack, Projects, OpenSource, Outro];
const NOTCH = [210, 180, 226, 278, 180];
const W = 1600;

const endOf = (i: number) => WORKSPACES[i + 1]?.start ?? DURATION - SLIDE;

const Bar: React.FC = () => {
  const f = useCurrentFrame();
  // Workspace position as a float: 1.5 means halfway between the 2nd and 3rd.
  // After the last one it wraps to 0, so the video loops cleanly.
  const pos = WORKSPACES.slice(1).reduce((p, w) => p + tween(f, w.start, w.start + SLIDE), 0);
  const wrap = tween(f, DURATION - SLIDE, DURATION - 1);
  const on = (i: number) => {
    const here = Math.max(0, 1 - Math.abs(pos - i));
    return i === 0 ? Math.max(here, wrap) : here * (1 - wrap);
  };
  const active = WORKSPACES.map((_, i) => on(i));
  const width = active.reduce((sum, a, i) => sum + a * NOTCH[i], 0);
  return (
    <>
      <div style={{position: 'absolute', left: 30, top: 24, display: 'flex', gap: 12}}>
        {active.map((a, i) => (
          <div
            key={i}
            style={{
              height: 22,
              width: 22 + 42 * a,
              borderRadius: 11,
              background: interpolateColors(a, [0, 1], [colors.line, colors.text]),
            }}
          />
        ))}
      </div>
      <div
        style={{
          position: 'absolute',
          left: W / 2,
          top: 0,
          translate: '-50% 0px',
          width: width + 40,
          height: 66,
          borderRadius: '0 0 26px 26px',
          background: '#04060D',
          overflow: 'hidden',
        }}
      >
        {WORKSPACES.map((w, i) => (
          <div
            key={w.id}
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 32,
              fontWeight: 500,
              whiteSpace: 'nowrap',
              opacity: Math.max(0, active[i] * 2 - 1),
              translate: `0px ${(1 - active[i]) * 30}px`,
            }}
          >
            {w.id}
          </div>
        ))}
      </div>
      <svg
        viewBox="0 0 24 24"
        width={38}
        height={38}
        fill={colors.dim}
        style={{position: 'absolute', right: 32, top: 16}}
      >
        <path d={siArchlinux.path} />
      </svg>
    </>
  );
};

export const Intro: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        fontFamily: theme.display,
        color: colors.text,
        background: `radial-gradient(ellipse 80% 90% at 70% 110%, ${colors.bgLift}, ${colors.bg} 75%)`,
      }}
    >
      {SCENES.map((Scene, i) => {
        const {start, id} = WORKSPACES[i];
        const end = endOf(i);
        const enter = i === 0 ? 1 : tween(f, start, start + SLIDE, 0, 1, ease.out);
        const leave = tween(f, end, end + SLIDE - 1, 0, 1, ease.out);
        return (
          <Sequence key={id} name={id} from={start} durationInFrames={end - start + SLIDE}>
            <AbsoluteFill style={{translate: `${(1 - enter - leave) * W}px 0px`}}>
              <Scene />
            </AbsoluteFill>
          </Sequence>
        );
      })}
      <Bar />
      <Audio src={staticFile('mix.wav')} />
    </AbsoluteFill>
  );
};
