import React from 'react';
import {
  siDocker,
  siGithubactions,
  siGo,
  siLinux,
  siNextdotjs,
  siOpenjdk,
  siPostgresql,
  siReact,
  siRedis,
  siSpringboot,
  siTailwindcss,
  siTypescript,
} from 'simple-icons';
import {theme} from './theme';
import {OPENS} from './timeline';
import {type IconData, Rect, Rise, Tech, Win} from './ui';

type Column = {title: string; note: string; tech: [string, IconData?][]};

const COLUMNS: Column[] = [
  {
    title: 'The API',
    note: 'where the rules live',
    tech: [
      ['Spring Boot', siSpringboot],
      ['Java', siOpenjdk],
      ['Go', siGo],
      ['PostgreSQL', siPostgresql],
      ['Redis', siRedis],
    ],
  },
  {
    title: 'The cloud',
    note: 'where it runs',
    tech: [
      ['AWS'],
      ['Docker', siDocker],
      ['GitHub Actions', siGithubactions],
      ['Linux', siLinux],
    ],
  },
  {
    title: 'The screen',
    note: 'what people touch',
    tech: [
      ['Next.js', siNextdotjs],
      ['React', siReact],
      ['TypeScript', siTypescript],
      ['Tailwind CSS', siTailwindcss],
    ],
  },
];

const [A, B, C] = OPENS.stack;
const Y = 88;
const H = 788;
const TILES: {at: number; rect: Rect}[][] = [
  [
    {at: 0, rect: [24, Y, 1552, H]},
    {at: B, rect: [24, Y, 764, H]},
    {at: C, rect: [24, Y, 501, H]},
  ],
  [
    {at: 0, rect: [812, Y, 764, H]},
    {at: C, rect: [549, Y, 502, H]},
  ],
  [{at: 0, rect: [1075, Y, 501, H]}],
];

export const Stack: React.FC = () => (
  <>
    {COLUMNS.map((col, i) => {
      const open = OPENS.stack[i];
      const first = i === 0 ? -4 : open + 4; // the first tile arrives with the workspace slide
      return (
        <Win
          key={col.title}
          open={i === 0 ? A - 20 : open}
          tiles={TILES[i]}
          focus={[[i === 0 ? -20 : open, OPENS.stack[i + 1] ?? 999]]}
          padding={48}
        >
          <Rise at={first}>
            <div style={{fontSize: 78, fontWeight: 700, letterSpacing: -2.5, whiteSpace: 'nowrap'}}>
              {col.title}
            </div>
            <div style={{fontSize: 36, color: theme.colors.dim, marginTop: 8, whiteSpace: 'nowrap'}}>
              {col.note}
            </div>
          </Rise>
          <div style={{display: 'flex', flexDirection: 'column', gap: 34, marginTop: 72}}>
            {col.tech.map(([label, icon], j) => (
              <Tech
                key={label}
                label={label}
                icon={icon ?? AWS_CLOUD}
                at={first + 7 + j * 4}
                size={42}
              />
            ))}
          </div>
        </Win>
      );
    })}
  </>
);

// simple-icons no longer ships the AWS mark, so a plain cloud stands in.
const AWS_CLOUD: IconData = {
  title: 'Cloud',
  path: 'M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z',
};
