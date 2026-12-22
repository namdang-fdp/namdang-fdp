import React from 'react';
import {useCurrentFrame} from 'remotion';
import {theme} from './theme';
import {OPENS} from './timeline';
import {Rise, tween, Win} from './ui';

const {colors} = theme;
const [, CUE] = OPENS.projects;

const Heading: React.FC<{at: number; name: string; what: string}> = ({at, name, what}) => (
  <Rise at={at}>
    <div style={{fontSize: 116, fontWeight: 700, letterSpacing: -4.5, lineHeight: 1}}>{name}</div>
    <div style={{fontSize: 42, lineHeight: 1.35, color: colors.dim, marginTop: 22, width: 640}}>
      {what}
    </div>
  </Rise>
);

const Skills: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 26, width: 664}}>
      {['Listening', 'Reading', 'Writing', 'Speaking'].map((s, i) => (
        <Rise key={s} at={at + i * 4} style={{display: 'flex', alignItems: 'center'}}>
          <span style={{fontSize: 36, fontWeight: 500, width: 210}}>{s}</span>
          <div style={{flex: 1, height: 16, borderRadius: 8, background: colors.line}}>
            <div
              style={{
                height: 16,
                borderRadius: 8,
                background: colors.warm,
                width: `${tween(f, at + 6 + i * 4, at + 40 + i * 4, 4, [86, 94, 74, 80][i])}%`,
              }}
            />
          </div>
        </Rise>
      ))}
    </div>
  );
};

const Voice: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 11, height: 210}}>
      {Array.from({length: 27}, (_, i) => {
        const grow = tween(f, at + i, at + i + 14);
        const envelope = Math.sin(((i + 1) / 28) * Math.PI);
        const talk = Math.abs(Math.sin(f / 5 + i * 1.7) * Math.cos(f / 9 + i * 0.6));
        return (
          <div
            key={i}
            style={{
              width: 13,
              height: 13 + 190 * grow * envelope * (0.2 + 0.8 * talk),
              borderRadius: 7,
              background: colors.warm,
            }}
          />
        );
      })}
    </div>
  );
};

const Built: React.FC<{at: number; children: string}> = ({at, children}) => (
  <Rise at={at} style={{position: 'absolute', left: 52, bottom: 44}}>
    <div style={{fontSize: 32, color: colors.dim, whiteSpace: 'nowrap'}}>{children}</div>
  </Rise>
);

export const Projects: React.FC = () => (
  <>
    <Win
      open={-20}
      tiles={[
        {at: 0, rect: [24, 88, 1552, 788]},
        {at: CUE, rect: [24, 88, 764, 788]},
      ]}
      focus={[[-20, CUE]]}
      padding={50}
    >
      <Heading at={-4} name="Band Up" what="IELTS practice for all four skills, scored by AI" />
      <div style={{position: 'absolute', left: 50, top: 370}}>
        <Skills at={5} />
      </div>
      <Built at={18}>Next.js, Spring Boot, Redis, AWS</Built>
    </Win>
    <Win
      open={CUE}
      tiles={[{at: 0, rect: [812, 88, 764, 788]}]}
      focus={[[CUE, 999]]}
      padding={50}
    >
      <Heading at={CUE + 4} name="RoleCue" what="Practise a real job interview out loud with an AI" />
      <div style={{position: 'absolute', left: 50, top: 385}}>
        <Voice at={CUE + 10} />
      </div>
      <Built at={CUE + 22}>Next.js, Go, Three.js, Terraform</Built>
    </Win>
  </>
);
