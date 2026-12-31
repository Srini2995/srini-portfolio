import localFont from 'next/font/local';

/** Same file as the legible font, but preloaded: on the clinic page it sets everything. */
export const clinicFont = localFont({
  src: './fonts/atkinson.woff2',
  weight: '200 800',
  variable: '--font-legible',
});
