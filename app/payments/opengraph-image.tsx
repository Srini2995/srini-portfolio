import { shareImage, shareSize } from '@/lib/share-image';

export const size = shareSize;
export const contentType = 'image/png';
export const alt = 'Settle, a live payments desk demo.';

export default function Image() {
  return shareImage({ title: 'Settle, a live payments desk', ground: '#06302f', ink: '#e3fbf7' });
}
