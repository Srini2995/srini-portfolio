import localFont from 'next/font/local';

/** Stretchable headline letters. Only basic letters are kept, so the file stays small. */
export const displayFont = localFont({
  src: './fonts/mona-display.woff2',
  weight: '500 900',
  variable: '--font-display',
  display: 'swap',
  declarations: [{ prop: 'font-stretch', value: '75% 125%' }],
});
