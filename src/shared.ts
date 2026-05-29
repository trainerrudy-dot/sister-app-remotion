import { loadFont } from '@remotion/google-fonts/Poppins';

export const { fontFamily: poppins } = loadFont();

export const grid = {
  backgroundImage: [
    'linear-gradient(rgba(3,152,158,0.06) 1px, transparent 1px)',
    'linear-gradient(90deg, rgba(3,152,158,0.06) 1px, transparent 1px)',
  ].join(','),
  backgroundSize: '80px 80px',
};
