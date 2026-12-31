import { useId } from 'react';
import type { ArtKind, Product } from '@/lib/store/products';

/**
 * Every product picture is drawn here as SVG and arrives inside the HTML, so the
 * shop makes no image requests and stays sharp at any size.
 */

const metals = {
  brass: { light: '#fff0b8', mid: '#e3a92f', dark: '#8a5a0a', edge: '#ffd873' },
  steel: { light: '#ffffff', mid: '#c4ced8', dark: '#74818e', edge: '#eef3f7' },
  dark: { light: '#7a4a31', mid: '#4a281a', dark: '#1f0f09', edge: '#8f5a3d' },
} as const;

interface ShapeProps {
  fill: string;
  shade: string;
  edge: string;
  label: string;
}

function Shape({ kind, fill, shade, edge, label }: ShapeProps & { kind: ArtKind }) {
  switch (kind) {
    case 'filter':
      return (
        <>
          <path d="M58 132h84v78q0 8-8 8H66q-8 0-8-8z" fill={fill} />
          <path d="M52 58h96v66q0 10-8 10H60q-8 0-8-10z" fill={fill} />
          <path d="M52 124q48 12 96 0v4q-4 8-10 8H62q-8 0-10-8z" fill={shade} opacity=".55" />
          <path d="M48 52h104v9H48z" fill={edge} />
          <path d="M56 52q44-20 88 0z" fill={fill} />
          <path d="M92 45V32a8 8 0 0 1 16 0v13z" fill={shade} />
          <path d="M58 146h84" stroke={shade} strokeWidth="2" opacity=".5" />
        </>
      );
    case 'davara':
      return (
        <>
          <path d="M70 52h60l-7 124H77z" fill={fill} />
          <path d="M66 46h68v8H66z" fill={edge} />
          <path d="M74 62h52l-1 12q-25 8-50 0z" fill="#6b3a1e" />
          <path d="M74 62q26-10 52 0-26 9-52 0z" fill="#f6e3c5" />
          <path d="M26 152h148l-14 54q-3 10-14 10H54q-11 0-14-10z" fill={fill} />
          <path d="M20 145h160v9H20z" fill={edge} />
          <path d="M34 182h132" stroke={shade} strokeWidth="2" opacity=".5" />
        </>
      );
    case 'tumbler':
      return (
        <>
          <path d="M34 122h56l-6 92H40z" fill={fill} />
          <path d="M30 116h64v8H30z" fill={edge} />
          <path d="M108 122h56l-6 92h-44z" fill={fill} />
          <path d="M104 116h64v8h-64z" fill={edge} />
          <path d="M71 30h56l-6 84H77z" fill={fill} />
          <path d="M67 24h64v8H67z" fill={edge} />
        </>
      );
    case 'bag':
      return (
        <>
          <path d="M50 62h100l6 148q0 8-8 8H52q-8 0-8-8z" fill={fill} />
          <path d="M50 34h100v28H50z" fill={shade} />
          <path d="M50 48h100" stroke={edge} strokeWidth="2" strokeDasharray="5 4" />
          <circle cx="100" cy="138" r="36" fill={label} />
          <path
            d="M100 112c-17 8-17 44 0 52 17-8 17-44 0-52zm0 0c-9 18 9 34 0 52"
            fill="none"
            stroke={shade}
            strokeWidth="5"
          />
        </>
      );
    case 'pot':
      return (
        <>
          <path d="M44 74h100v130q0 12-12 12H56q-12 0-12-12z" fill={fill} />
          <path d="M32 64q6 12 12 12h100q8 0 10-12z" fill={edge} />
          <path d="M144 98h36q8 0 8 9t-8 9h-36z" fill="#1b1b1f" />
          <path d="M44 196h100v8q0 12-12 12H56q-12 0-12-12z" fill="#c8693a" />
        </>
      );
    case 'tin':
      return (
        <>
          <path d="M46 92h108v114q0 10-10 10H56q-10 0-10-10z" fill={fill} />
          <path d="M42 58h116v36H42z" fill={fill} />
          <path d="M42 90h116v7H42z" fill={shade} opacity=".6" />
          <path d="M42 54h116v7H42z" fill={edge} />
          <path d="M84 54q16-22 32 0" fill="none" stroke={edge} strokeWidth="7" />
          <path d="M46 134h108v40H46z" fill={label} />
        </>
      );
  }
}

export function ProductArt({ art, title }: { art: Product['art']; title?: string }) {
  const id = useId();
  const metal = metals[art.metal];

  return (
    <svg
      viewBox="0 0 200 240"
      className="block size-full"
      style={{ background: art.ground }}
      {...(title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true })}
    >
      <defs>
        <linearGradient id={id}>
          <stop offset="0" stopColor={metal.dark} />
          <stop offset=".18" stopColor={metal.mid} />
          <stop offset=".36" stopColor={metal.light} />
          <stop offset=".5" stopColor={metal.mid} />
          <stop offset=".85" stopColor={metal.mid} />
          <stop offset="1" stopColor={metal.dark} />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="219" rx="72" ry="8" fill="#000" opacity=".28" />
      <Shape
        kind={art.kind}
        fill={`url(#${id})`}
        shade={metal.dark}
        edge={metal.edge}
        label={art.ground}
      />
    </svg>
  );
}
