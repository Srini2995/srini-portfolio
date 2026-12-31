import { shareImage, shareSize } from '@/lib/share-image';

export const size = shareSize;
export const contentType = 'image/png';
export const alt = 'Book a clinic visit, an accessible booking demo.';

export default function Image() {
  return shareImage({
    title: 'Book a clinic visit, no mouse needed',
    ground: '#fff04d',
    ink: '#000000',
  });
}
