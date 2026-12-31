import { shareImage, shareSize } from '@/lib/share-image';

export const size = shareSize;
export const contentType = 'image/png';
export const alt = 'Second Tumbler, a demo coffee shop with a four-field checkout.';

export default function Image() {
  return shareImage({
    title: 'A coffee shop with a four-field checkout',
    ground: '#ffe3ec',
    ink: '#3a0014',
    bands: ['#d8315b', '#3a0014'],
  });
}
