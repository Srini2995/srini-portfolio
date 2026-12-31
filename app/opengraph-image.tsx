import { shareImage, shareSize } from '@/lib/share-image';

export const size = shareSize;
export const contentType = 'image/png';
export const alt = 'Srinivasa KG, Senior Frontend Engineer. Nine years of work you can use.';

export default function Image() {
  return shareImage({
    title: 'Nine years of frontend work you can use',
    ground: '#ffa6c9',
    ink: '#2a0a3c',
    bands: ['#cfeee0', '#ffc629', '#0b3b9c', '#04140a'],
  });
}
