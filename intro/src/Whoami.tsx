import React from 'react';
import {Img, staticFile, useCurrentFrame} from 'remotion';
import {theme} from './theme';
import {OPENS, TYPING} from './timeline';
import {Prompt, Rise, tween, Win} from './ui';

const {colors} = theme;
const [TERM, FACE] = OPENS.whoami;

// Eye centres in the 456px avatar, as fractions of its size.
const EYES = [
  [0.283, 0.425],
  [0.688, 0.38],
];

export const Whoami: React.FC = () => {
  const f = useCurrentFrame();
  const lit = tween(f, FACE + 14, FACE + 26) * (0.8 + Math.sin(f / 7) * 0.2);
  const size = 830;
  return (
    <>
      <Win
        open={TERM}
        tiles={[
          {at: 0, rect: [24, 88, 1552, 788]},
          {at: FACE, rect: [24, 88, 936, 788]},
        ]}
        focus={[[TERM, FACE], [FACE + 22, 999]]}
        padding={56}
      >
        <Prompt {...TYPING.whoami} />
        <div style={{width: 830, marginTop: 84}}>
          <Rise at={FACE + 2}>
            <div style={{fontSize: 176, fontWeight: 700, letterSpacing: -7, lineHeight: 1}}>
              Nam Dang
            </div>
          </Rise>
          <Rise at={FACE + 8}>
            <div style={{fontSize: 64, fontWeight: 500, color: colors.hero, marginTop: 22}}>
              Fullstack Developer
            </div>
          </Rise>
          <Rise at={FACE + 20}>
            <div style={{fontSize: 42, lineHeight: 1.4, color: colors.dim, marginTop: 76}}>
              I build systems that are maintainable, scalable, and{' '}
              <span style={{color: colors.text, fontWeight: 700}}>actually usable.</span>
            </div>
          </Rise>
        </div>
      </Win>
      <Win
        open={FACE}
        tiles={[{at: 0, rect: [984, 88, 592, 788]}]}
        focus={[[FACE, FACE + 22]]}
        padding={0}
      >
        <div
          style={{
            position: 'absolute',
            width: size,
            height: size,
            left: -108,
            top: -20,
            scale: String(tween(f, FACE, 128, 1.12, 1)),
          }}
        >
          <Img src={staticFile('avatar.jpg')} style={{width: size, height: size}} />
          {EYES.map(([x, y]) => (
            <div
              key={x}
              style={{
                position: 'absolute',
                left: x * size - 130,
                top: y * size - 130,
                width: 260,
                height: 260,
                opacity: lit,
                mixBlendMode: 'screen',
                background: `radial-gradient(circle, ${colors.hero}CC, ${colors.hero}33 32%, transparent 66%)`,
              }}
            />
          ))}
        </div>
      </Win>
    </>
  );
};
