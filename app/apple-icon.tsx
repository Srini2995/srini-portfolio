import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

const bands = ['#cfeee0', '#ffc629', '#0b3b9c', '#04140a'];

export default function AppleIcon() {
  return new ImageResponse(
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%' }}>
      {bands.map((color) => (
        <div key={color} style={{ display: 'flex', flex: 1, background: color }} />
      ))}
      <div
        style={{
          position: 'absolute',
          top: 42,
          left: 42,
          width: 96,
          height: 96,
          borderRadius: 48,
          background: '#ffa6c9',
        }}
      />
    </div>,
    size,
  );
}
