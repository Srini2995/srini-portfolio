import localFont from 'next/font/local';

/**
 * One font per industry. They are not preloaded: the browser fetches each one
 * only when text that uses it is about to be drawn.
 */
export const stickerFont = localFont({
  src: './fonts/bagel-fat-one.woff2',
  weight: '400',
  variable: '--font-sticker',
  preload: false,
});

export const cockpitFont = localFont({
  src: './fonts/b612.woff2',
  weight: '700',
  variable: '--font-cockpit',
  preload: false,
});

export const terminalFont = localFont({
  src: './fonts/vt323.woff2',
  weight: '400',
  variable: '--font-terminal',
  preload: false,
});

export const editorialFont = localFont({
  src: './fonts/bodoni.woff2',
  weight: '400 900',
  variable: '--font-editorial',
  adjustFontFallback: 'Times New Roman',
  preload: false,
});

export const legibleFont = localFont({
  src: './fonts/atkinson.woff2',
  weight: '200 800',
  variable: '--font-legible',
  preload: false,
});
