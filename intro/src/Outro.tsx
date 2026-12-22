import React from 'react';
import {siGithub} from 'simple-icons';
import {theme} from './theme';
import {TYPING} from './timeline';
import {Prompt, Rise, Win} from './ui';

const {colors} = theme;

export const Outro: React.FC = () => (
  <Win
    open={-20}
    tiles={[{at: 0, rect: [160, 142, 1280, 680]}]}
    focus={[[-20, 999]]}
    padding={64}
  >
    <Prompt {...TYPING.outro} />
    <div style={{fontSize: 100, fontWeight: 700, letterSpacing: -3.5, lineHeight: 1.18, marginTop: 64, whiteSpace: 'nowrap'}}>
      <Rise at={36}>Simple and explicit</Rise>
      <Rise at={42} style={{color: colors.dim}}>
        over clever and fragile.
      </Rise>
    </div>
    <Rise at={56} style={{position: 'absolute', left: 64, bottom: 60}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 22, fontSize: 48, fontWeight: 500}}>
        <svg viewBox="0 0 24 24" width={54} height={54} fill={colors.text}>
          <path d={siGithub.path} />
        </svg>
        <span>
          github.com/<span style={{color: colors.hero}}>namdang-fdp</span>
        </span>
      </div>
    </Rise>
  </Win>
);
