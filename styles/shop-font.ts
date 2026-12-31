import localFont from 'next/font/local';

/** Same file as the editorial font, but preloaded: in the shop it sets the main headline. */
export const shopFont = localFont({
  src: './fonts/bodoni.woff2',
  weight: '400 900',
  variable: '--font-editorial',
  adjustFontFallback: 'Times New Roman',
});
