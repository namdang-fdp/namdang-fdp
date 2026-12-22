import {loadFont} from '@remotion/fonts';
import {Easing, staticFile} from 'remotion';

loadFont({family: 'Rubik', url: staticFile('fonts/rubik.woff2'), weight: '300 900'});
loadFont({family: 'JetBrains Mono', url: staticFile('fonts/jetbrains-mono.woff2'), weight: '100 800'});

// Palette sampled from the profile avatar: night navy, icy hair, lit eyes, warm rim light.
export const theme = {
  colors: {
    bg: '#0A0E1B',
    bgLift: '#1A2442',
    window: '#111729',
    line: '#28324F',
    hero: '#45DEFF',
    warm: '#F0967A',
    text: '#EAF0FF',
    dim: '#9BA9CC',
  },
  display: 'Rubik',
  mono: 'JetBrains Mono',
  ease: {
    out: Easing.bezier(0.16, 1, 0.3, 1),
    in: Easing.bezier(0.7, 0, 0.84, 0),
    inOut: Easing.bezier(0.83, 0, 0.17, 1),
    pop: Easing.bezier(0.2, 1.25, 0.4, 1), // Hyprland-style overshoot
  },
};
