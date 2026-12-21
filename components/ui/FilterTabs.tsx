'use client';

export type FilterOption = { label: string; count: number };

/**
 * Shared filter control for card grids. Buttons meet a 44px touch target and
 * show the active state with shape plus colour, not colour alone.
 */
export function FilterTabs({
  options,
  value,
  onChange,
  label,
}: {
  options: FilterOption[];
  value: string;
  onChange: (next: string) => void;
  label: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-1" role="group" aria-label={label}>
      {options.map((option) => {
        const active = option.label === value;
        return (
          <button
            key={option.label}
            type="button"
            onClick={() => onChange(option.label)}
            aria-pressed={active}
            className={`flex min-h-[44px] items-center gap-2 rounded-full border px-3.5 font-mono text-[11px] uppercase tracking-[0.06em] transition-colors ${
              active
                ? 'border-accent/60 bg-accent/10 text-body'
                : 'border-transparent text-muted hover:bg-cloud/[0.05] hover:text-body'
            }`}
          >
            {option.label}
            <span className={`text-[9px] ${active ? 'text-accent' : 'text-muted/80'}`}>
              {String(option.count).padStart(2, '0')}
            </span>
          </button>
        );
      })}
    </div>
  );
}
