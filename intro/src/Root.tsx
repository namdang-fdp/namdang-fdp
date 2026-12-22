import React from 'react';
import {Composition} from 'remotion';
import {Intro} from './Intro';
import {DURATION, FPS} from './timeline';

export const Root: React.FC = () => (
  <Composition
    id="Intro"
    component={Intro}
    width={1600}
    height={900}
    fps={FPS}
    durationInFrames={DURATION}
  />
);
