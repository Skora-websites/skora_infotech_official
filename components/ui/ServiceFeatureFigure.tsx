'use client';

import type { ComponentType, CSSProperties } from 'react';
import { BrandIdentityFigure } from '@/components/ui/BrandIdentityFigure';
import {
  Branches,
  Cabinet,
  Dish,
  Drawer,
  Elevator,
  Exploded,
  Format,
  Hub,
  Laptop,
  Lockers,
  Loupe,
  Padlock,
  Patch,
  Phone,
  Phosphor,
  Plot,
  Plug,
  Query,
  Rebuild,
  Relay,
  Riffle,
  Router,
  Settle,
  Sieve,
  Slow,
  Stack,
  Terminal,
  Turntable,
  Vault,
  type HairlineProps,
} from '@lucasmarkes/hairline/react';

type FigureComponent = ComponentType<HairlineProps>;

const SERVICE_FIGURES: Record<string, [FigureComponent, FigureComponent, FigureComponent, FigureComponent]> = {
  'website-design': [Exploded, Format, Loupe, Laptop],
  'digital-marketing': [Loupe, Plot, Riffle, Relay],
  branding: [Settle, Phosphor, Riffle, Drawer],
  'video-production': [Turntable, Query, Phone, Slow],
  'mobile-development': [Riffle, Phone, Hub, Rebuild],
  'cloud-services': [Plug, Branches, Router, Cabinet],
  'saas-development': [Lockers, Vault, Elevator, Terminal],
  crm: [Sieve, Stack, Patch, Plot],
  pms: [Stack, Branches, Plot, Padlock],
  healthcare: [Exploded, Riffle, Dish, Loupe],
};

const CARD_FIGURES: Partial<Record<string, FigureComponent>> = {
  'website-design': Exploded,
  'digital-marketing': Plot,
  'video-production': Phosphor,
  'mobile-development': Phone,
  'cloud-services': Cabinet,
  'saas-development': Terminal,
  crm: Hub,
  pms: Branches,
};

const DEFAULT_FIGURES: [FigureComponent, FigureComponent, FigureComponent, FigureComponent] = [
  Exploded,
  Hub,
  Terminal,
  Plot,
];

const HAIRLINE_THEME = {
  '--hairline-plate': '#f8fbff',
  '--hairline-hi': '#2563eb',
  '--hairline-edge': '#08111f',
  '--hairline-mid': '#526074',
  '--hairline-lo': '#cbd5e4',
  '--hairline-stroke': '1',
} as CSSProperties;

export function ServiceCardFigure({ slug, label }: { slug: string; label: string }) {
  if (slug === 'branding') {
    return (
      <div style={HAIRLINE_THEME} className="mx-auto w-full max-w-[160px]">
        <BrandIdentityFigure label={label} />
      </div>
    );
  }

  const Figure = CARD_FIGURES[slug] ?? Exploded;

  return (
    <div style={HAIRLINE_THEME} className="mx-auto w-full max-w-[160px]">
      <Figure theme="light" intensity={0.7} label={label} className="w-full" />
    </div>
  );
}

export function ServiceFeatureFigure({
  slug,
  index,
  label,
}: {
  slug: string;
  index: number;
  label: string;
}) {
  const figures = SERVICE_FIGURES[slug] ?? DEFAULT_FIGURES;
  const Figure = figures[index % figures.length];

  return (
    <div style={HAIRLINE_THEME} className="w-full">
      <Figure theme="light" intensity={0.7} label={label} className="w-full" />
    </div>
  );
}
