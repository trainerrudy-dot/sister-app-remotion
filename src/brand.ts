export const BRAND = {
  // Primary colors
  orange: '#f86300',
  teal: '#03989e',
  tealDark: '#026b70',      // teal darkened for use as background behind white text

  // Backgrounds
  background: '#0a0f0f',    // near-black base
  bgTeal: '#041c1e',        // dark teal-tinted scene background
  bgOrange: '#140800',      // dark orange-tinted scene background

  // Text
  text: '#f0ece4',

  // Typography — minimum 44px. Headlines 100px+. Nothing smaller.
  fontFamily: 'Poppins',
  fontWeight: 800,
  letterSpacing: '-0.04em',

  heading: {
    fontFamily: 'Poppins',
    fontWeight: 800,
    letterSpacing: '-0.04em',
    color: '#f0ece4',
  },
} as const;
