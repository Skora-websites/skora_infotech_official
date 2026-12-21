'use client';

import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState, type PointerEvent } from 'react';

const COS45 = Math.SQRT1_2;
const SIN45 = Math.SQRT1_2;
const K = 0.5;
const ZF = Math.sqrt(1 - K * K);
const SCALE = 1.65;
const OX = 200;
const OY = 178;

type Pt3 = readonly [number, number, number];

function iso(x: number, y: number, z: number): [number, number] {
  const X = x * COS45 - y * SIN45;
  const Y = x * SIN45 + y * COS45;
  return [OX + SCALE * X, OY + SCALE * (Y * K - z * ZF)];
}

function isoDelta(dx: number, dy: number, dz: number): [number, number] {
  const X = dx * COS45 - dy * SIN45;
  const Y = dx * SIN45 + dy * COS45;
  return [SCALE * X, SCALE * (Y * K - dz * ZF)];
}

function ptsAttr(pts: readonly [number, number][]): string {
  return pts.map(([px, py]) => `${px.toFixed(1)},${py.toFixed(1)}`).join(' ');
}

function IsoBox({
  x0,
  x1,
  y0,
  y1,
  z0,
  z1,
  topFill = 'var(--hairline-plate, #f8fbff)',
  sideFill = 'var(--hairline-plate, #f8fbff)',
  edgeStroke = 'var(--hairline-edge, #08111f)',
  midStroke = 'var(--hairline-mid, #526074)',
  active = false,
}: {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  z0: number;
  z1: number;
  topFill?: string;
  sideFill?: string;
  edgeStroke?: string;
  midStroke?: string;
  active?: boolean;
}) {
  const frontLeft = [
    iso(x0, y1, z0),
    iso(x1, y1, z0),
    iso(x1, y1, z1),
    iso(x0, y1, z1),
  ];
  const frontRight = [
    iso(x1, y0, z0),
    iso(x1, y1, z0),
    iso(x1, y1, z1),
    iso(x1, y0, z1),
  ];
  const topFace = [
    iso(x0, y0, z1),
    iso(x1, y0, z1),
    iso(x1, y1, z1),
    iso(x0, y1, z1),
  ];

  const stroke = active ? 'var(--hairline-hi, #2563eb)' : edgeStroke;

  return (
    <g>
      <polygon
        points={ptsAttr(frontLeft)}
        fill={sideFill}
        stroke={midStroke}
        strokeWidth="var(--hairline-stroke, 1)"
        vectorEffect="non-scaling-stroke"
        strokeLinejoin="round"
      />
      <polygon
        points={ptsAttr(frontRight)}
        fill={sideFill}
        stroke={midStroke}
        strokeWidth="var(--hairline-stroke, 1)"
        vectorEffect="non-scaling-stroke"
        strokeLinejoin="round"
      />
      <polygon
        points={ptsAttr(topFace)}
        fill={topFill}
        stroke={stroke}
        strokeWidth="var(--hairline-stroke, 1)"
        vectorEffect="non-scaling-stroke"
        strokeLinejoin="round"
        style={{ transition: 'stroke 280ms cubic-bezier(0.2, 0.8, 0.2, 1)' }}
      />
    </g>
  );
}

function isoPath(points: readonly Pt3[], closed = false): string {
  const projected = points.map(([x, y, z]) => iso(x, y, z));
  const d = projected
    .map(([px, py], idx) => `${idx === 0 ? 'M' : 'L'}${px.toFixed(1)} ${py.toFixed(1)}`)
    .join(' ');
  return closed ? `${d} Z` : d;
}

function isoCirclePath(cx: number, cy: number, z: number, r: number, segments = 32): string {
  const pts: Pt3[] = [];
  for (let i = 0; i < segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r, z]);
  }
  return isoPath(pts, true);
}

const BASE_GRID_LINES = [-48, -24, 0, 24, 48];
const BASE_Z = 4;
const TYPE_Z = 18;
const EMBLEM_Z = 32;
const LC_X = -12;
const LC_Y = 20;

const SWATCHES = [
  {
    idx: 0,
    xOff: 20,
    yOff: -20,
    z: 18,
    chipFill: 'var(--hairline-lo, #cbd5e4)',
    chipStroke: 'var(--hairline-mid, #526074)',
  },
  {
    idx: 1,
    xOff: 27,
    yOff: -1,
    z: 26,
    chipFill: 'var(--hairline-edge, #08111f)',
    chipStroke: 'var(--hairline-edge, #08111f)',
  },
  {
    idx: 2,
    xOff: 34,
    yOff: 18,
    z: 34,
    chipFill: 'var(--hairline-hi, #2563eb)',
    chipStroke: 'var(--hairline-hi, #2563eb)',
  },
] as const;

export function BrandIdentityFigure({ label = 'Branding & Visual Identity' }: { label?: string }) {
  const reduce = Boolean(useReducedMotion());
  const [hovered, setHovered] = useState(false);

  const typeRef = useRef<SVGGElement>(null);
  const emblemRef = useRef<SVGGElement>(null);
  const swatch0Ref = useRef<SVGGElement>(null);
  const swatch1Ref = useRef<SVGGElement>(null);
  const swatch2Ref = useRef<SVGGElement>(null);

  // Target & current damped animation state [hoverAmount, pointerX, pointerY]
  const targetRef = useRef({ active: 0, px: 0, py: 0 });
  const currentRef = useRef({
    typeZ: 0,
    emblemZ: 0,
    fan: 0,
    tiltX: 0,
    tiltY: 0,
  });
  const rafRef = useRef<number | null>(null);

  const startLoop = useRef<() => void>(() => {});

  useEffect(() => {
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      const target = targetRef.current;
      const cur = currentRef.current;

      const tTypeZ = target.active ? 7 + Math.max(0, -target.py) * 4.5 : 0;
      const tEmblemZ = target.active ? 10 + (1 - Math.abs(target.px)) * 3.5 : 0;
      const tFan = target.active ? 6 + Math.max(0, target.px) * 5.5 : 0;
      const tTiltX = target.active ? target.px * 2.5 : 0;
      const tTiltY = target.active ? target.py * 2.5 : 0;

      // Frame-rate independent exponential smoothing
      const ease = 1 - Math.exp(-9 * dt);
      cur.typeZ += (tTypeZ - cur.typeZ) * ease;
      cur.emblemZ += (tEmblemZ - cur.emblemZ) * ease;
      cur.fan += (tFan - cur.fan) * ease;
      cur.tiltX += (tTiltX - cur.tiltX) * ease;
      cur.tiltY += (tTiltY - cur.tiltY) * ease;

      const [tx, ty] = isoDelta(-cur.tiltX * 0.4, cur.tiltY * 0.4, cur.typeZ);
      typeRef.current?.setAttribute('transform', `translate(${tx.toFixed(2)}, ${ty.toFixed(2)})`);

      const [ex, ey] = isoDelta(cur.tiltX * 0.35, cur.tiltY * 0.35, cur.emblemZ);
      emblemRef.current?.setAttribute('transform', `translate(${ex.toFixed(2)}, ${ey.toFixed(2)})`);

      const [s0x, s0y] = isoDelta(0, -cur.fan * 0.55, cur.fan * 0.25);
      swatch0Ref.current?.setAttribute('transform', `translate(${s0x.toFixed(2)}, ${s0y.toFixed(2)})`);

      const [s1x, s1y] = isoDelta(cur.fan * 0.15, 0, cur.fan * 0.55);
      swatch1Ref.current?.setAttribute('transform', `translate(${s1x.toFixed(2)}, ${s1y.toFixed(2)})`);

      const [s2x, s2y] = isoDelta(cur.fan * 0.25, cur.fan * 0.55, cur.fan * 0.85);
      swatch2Ref.current?.setAttribute('transform', `translate(${s2x.toFixed(2)}, ${s2y.toFixed(2)})`);

      const settled =
        Math.abs(tTypeZ - cur.typeZ) < 0.02 &&
        Math.abs(tEmblemZ - cur.emblemZ) < 0.02 &&
        Math.abs(tFan - cur.fan) < 0.02 &&
        Math.abs(tTiltX - cur.tiltX) < 0.02 &&
        Math.abs(tTiltY - cur.tiltY) < 0.02;

      if (settled) {
        rafRef.current = null;
        return;
      }
      rafRef.current = requestAnimationFrame(step);
    };

    startLoop.current = () => {
      if (reduce) return;
      if (rafRef.current === null) {
        lastTime = performance.now();
        rafRef.current = requestAnimationFrame(step);
      }
    };

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [reduce]);

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    targetRef.current = {
      active: 1,
      px: Math.max(-1, Math.min(1, nx)),
      py: Math.max(-1, Math.min(1, ny)),
    };
    if (!hovered) setHovered(true);
    startLoop.current();
  };

  const handleLeave = () => {
    targetRef.current = { active: 0, px: 0, py: 0 };
    setHovered(false);
    startLoop.current();
  };

  const swatchRefs = [swatch0Ref, swatch1Ref, swatch2Ref];

  return (
    <div
      role="img"
      aria-label={label}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onPointerCancel={handleLeave}
      className="relative aspect-[5/4] w-full select-none"
    >
      <svg viewBox="0 0 400 320" fill="none" className="h-full w-full overflow-visible">
        {/* 1. Base brand-guidelines layout plinth & grid */}
        <IsoBox
          x0={-66}
          x1={66}
          y0={-62}
          y1={62}
          z0={0}
          z1={BASE_Z}
          midStroke="var(--hairline-lo, #cbd5e4)"
          edgeStroke="var(--hairline-mid, #526074)"
        />
        <g opacity={0.9}>
          {BASE_GRID_LINES.map((g) => (
            <g key={g}>
              <path
                d={isoPath([
                  [g, -54, BASE_Z],
                  [g, 54, BASE_Z],
                ])}
                stroke="var(--hairline-lo, #cbd5e4)"
                strokeWidth="var(--hairline-stroke, 1)"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d={isoPath([
                  [-58, g, BASE_Z],
                  [58, g, BASE_Z],
                ])}
                stroke="var(--hairline-lo, #cbd5e4)"
                strokeWidth="var(--hairline-stroke, 1)"
                vectorEffect="non-scaling-stroke"
              />
            </g>
          ))}
        </g>

        {/* 2. Typography specimen slab ("Aa") — back-left */}
        <g ref={typeRef}>
          <IsoBox
            x0={-58}
            x1={-8}
            y0={-54}
            y1={-6}
            z0={TYPE_Z - 4}
            z1={TYPE_Z}
            active={hovered}
          />
          <path
            d={isoPath([
              [-51, -38, TYPE_Z],
              [-15, -38, TYPE_Z],
            ])}
            stroke="var(--hairline-lo, #cbd5e4)"
            strokeWidth="var(--hairline-stroke, 1)"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d={isoPath([
              [-51, -21, TYPE_Z],
              [-15, -21, TYPE_Z],
            ])}
            stroke="var(--hairline-lo, #cbd5e4)"
            strokeWidth="var(--hairline-stroke, 1)"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d={isoPath([
              [-48, -21, TYPE_Z],
              [-41, -41, TYPE_Z],
              [-34, -21, TYPE_Z],
            ])}
            stroke={hovered ? 'var(--hairline-hi, #2563eb)' : 'var(--hairline-edge, #08111f)'}
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ transition: 'stroke 260ms ease' }}
          />
          <path
            d={isoPath([
              [-45.5, -27, TYPE_Z],
              [-36.5, -27, TYPE_Z],
            ])}
            stroke={hovered ? 'var(--hairline-hi, #2563eb)' : 'var(--hairline-edge, #08111f)'}
            strokeWidth="1.15"
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
            style={{ transition: 'stroke 260ms ease' }}
          />
          <path
            d={isoCirclePath(-24, -26.5, TYPE_Z, 5, 20)}
            stroke="var(--hairline-mid, #526074)"
            strokeWidth="1.1"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d={isoPath([
              [-19, -32, TYPE_Z],
              [-19, -21, TYPE_Z],
            ])}
            stroke="var(--hairline-mid, #526074)"
            strokeWidth="1.1"
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
          />
          <path
            d={isoPath([
              [-51, -13, TYPE_Z],
              [-22, -13, TYPE_Z],
            ])}
            stroke="var(--hairline-mid, #526074)"
            strokeWidth="var(--hairline-stroke, 1)"
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
          />
        </g>

        {/* 3. Logo mark & construction grid slab — front-left */}
        <g ref={emblemRef}>
          <IsoBox
            x0={-36}
            x1={12}
            y0={-4}
            y1={44}
            z0={EMBLEM_Z - 5}
            z1={EMBLEM_Z}
            active={hovered}
          />
          <path
            d={isoPath([
              [LC_X - 20, LC_Y, EMBLEM_Z],
              [LC_X + 20, LC_Y, EMBLEM_Z],
            ])}
            stroke="var(--hairline-lo, #cbd5e4)"
            strokeWidth="var(--hairline-stroke, 1)"
            strokeDasharray="3 3"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d={isoPath([
              [LC_X, LC_Y - 20, EMBLEM_Z],
              [LC_X, LC_Y + 20, EMBLEM_Z],
            ])}
            stroke="var(--hairline-lo, #cbd5e4)"
            strokeWidth="var(--hairline-stroke, 1)"
            strokeDasharray="3 3"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d={isoCirclePath(LC_X, LC_Y, EMBLEM_Z, 17.5, 32)}
            stroke={hovered ? 'var(--hairline-hi, #2563eb)' : 'var(--hairline-mid, #526074)'}
            strokeWidth="var(--hairline-stroke, 1)"
            strokeDasharray="3 2.5"
            vectorEffect="non-scaling-stroke"
            style={{ transition: 'stroke 260ms ease' }}
          />
          <path
            d={isoPath(
              [
                [LC_X, LC_Y - 13, EMBLEM_Z],
                [LC_X + 13, LC_Y, EMBLEM_Z],
                [LC_X, LC_Y + 13, EMBLEM_Z],
                [LC_X - 13, LC_Y, EMBLEM_Z],
              ],
              true,
            )}
            fill="var(--hairline-plate, #f8fbff)"
            stroke="var(--hairline-hi, #2563eb)"
            strokeWidth="1.35"
            vectorEffect="non-scaling-stroke"
            strokeLinejoin="round"
          />
          <path
            d={isoCirclePath(LC_X, LC_Y, EMBLEM_Z, 5.5, 24)}
            fill="var(--hairline-hi, #2563eb)"
            fillOpacity={hovered ? 0.16 : 0.08}
            stroke="var(--hairline-hi, #2563eb)"
            strokeWidth="1.15"
            vectorEffect="non-scaling-stroke"
            style={{ transition: 'fill-opacity 260ms ease' }}
          />
          {(
            [
              [LC_X - 17, LC_Y - 17],
              [LC_X + 17, LC_Y - 17],
              [LC_X + 17, LC_Y + 17],
              [LC_X - 17, LC_Y + 17],
            ] as const
          ).map(([ax, ay]) => (
            <path
              key={`${ax}-${ay}`}
              d={isoPath(
                [
                  [ax - 1.7, ay - 1.7, EMBLEM_Z],
                  [ax + 1.7, ay - 1.7, EMBLEM_Z],
                  [ax + 1.7, ay + 1.7, EMBLEM_Z],
                  [ax - 1.7, ay + 1.7, EMBLEM_Z],
                ],
                true,
              )}
              fill="var(--hairline-plate, #f8fbff)"
              stroke={hovered ? 'var(--hairline-hi, #2563eb)' : 'var(--hairline-edge, #08111f)'}
              strokeWidth="var(--hairline-stroke, 1)"
              vectorEffect="non-scaling-stroke"
              style={{ transition: 'stroke 260ms ease' }}
            />
          ))}
        </g>

        {/* 4. Color palette swatch fan — front-right */}
        {SWATCHES.map((sw, idx) => (
          <g key={sw.idx} ref={swatchRefs[idx]}>
            <IsoBox
              x0={sw.xOff}
              x1={sw.xOff + 24}
              y0={sw.yOff}
              y1={sw.yOff + 28}
              z0={sw.z - 3}
              z1={sw.z}
              active={hovered && sw.idx === 2}
            />
            <polygon
              points={ptsAttr([
                iso(sw.xOff + 3, sw.yOff + 3, sw.z),
                iso(sw.xOff + 21, sw.yOff + 3, sw.z),
                iso(sw.xOff + 21, sw.yOff + 18, sw.z),
                iso(sw.xOff + 3, sw.yOff + 18, sw.z),
              ])}
              fill={sw.chipFill}
              stroke={sw.chipStroke}
              strokeWidth="var(--hairline-stroke, 1)"
              vectorEffect="non-scaling-stroke"
              strokeLinejoin="round"
            />
            <path
              d={isoPath([
                [sw.xOff + 4, sw.yOff + 23, sw.z],
                [sw.xOff + 17, sw.yOff + 23, sw.z],
              ])}
              stroke="var(--hairline-mid, #526074)"
              strokeWidth="var(--hairline-stroke, 1)"
              vectorEffect="non-scaling-stroke"
              strokeLinecap="round"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
