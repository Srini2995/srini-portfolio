import localFont from 'next/font/local';

/** The voice of the whole site. The only font that loads on every page. */
export const textFont = localFont({
  src: './fonts/mona-text.woff2',
  weight: '200 900',
  variable: '--font-text',
  display: 'swap',
});
