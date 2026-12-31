import { ImageResponse } from 'next/og';
import { profile } from '@/content/profile';

export const shareSize = { width: 1200, height: 630 };

interface ShareImage {
  title: string;
  ground: string;
  ink: string;
  bands?: readonly string[];
}

/** The picture shown when a page is shared. Built once, at build time. */
export function shareImage({ title, ground, ink, bands = [] }: ShareImage) {
  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        height: '100%',
        background: ground,
        color: ink,
      }}
    >
      <div
        style={{
          display: 'flex',
          flex: 1,
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 64,
        }}
      >
        <div style={{ display: 'flex', fontSize: 34 }}>
          {profile.name}, {profile.role}
        </div>
        <div style={{ display: 'flex', fontSize: 92, lineHeight: 1, letterSpacing: -3 }}>
          {title}
        </div>
      </div>
      {bands.map((color) => (
        <div key={color} style={{ display: 'flex', height: 44, background: color }} />
      ))}
    </div>,
    shareSize,
  );
}
