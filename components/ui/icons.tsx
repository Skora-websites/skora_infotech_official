import type { SVGProps } from 'react';

type Props = SVGProps<SVGSVGElement>;

export function ArrowRight(props: Props) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function ArrowUpRight(props: Props) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" {...props}>
      <path d="M3 11 11 3M4 3h7v7" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function ArrowUp(props: Props) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" {...props}>
      <path d="M7 12V2M2.5 6.5 7 2l4.5 4.5" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function Check(props: Props) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" {...props}>
      <path d="M2 7.5 5.5 11 12 3.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function Plus(props: Props) {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true" {...props}>
      <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function Minus(props: Props) {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true" {...props}>
      <path d="M1 6h10" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function ChevronLeft(props: Props) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path d="M10 3 5 8l5 5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function ChevronRight(props: Props) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path d="m6 3 5 5-5 5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={className}>
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <path d="M1 1h7v7H1z" fill="currentColor" />
        <path d="M10 10h7v7h-7z" fill="#2563eb" />
        <path d="M10 1h7v7h-7z" stroke="currentColor" strokeWidth="1" />
        <path d="M1 10h7v7H1z" stroke="currentColor" strokeWidth="1" />
      </svg>
    </span>
  );
}
