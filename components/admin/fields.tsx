const inputClass =
  'mt-1 w-full border border-ink/20 bg-white px-2.5 py-1.5 text-[13px] outline-none focus:border-ink';

export function Field({
  label,
  name,
  defaultValue = '',
  type = 'text',
  required = false,
  placeholder,
  hint,
}: {
  label: string;
  name: string;
  defaultValue?: string | number;
  type?: string;
  required?: boolean;
  placeholder?: string;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink/50">{label}</span>
      <input
        name={name}
        type={type}
        defaultValue={defaultValue}
        required={required}
        placeholder={placeholder}
        className={inputClass}
      />
      {hint ? <span className="mt-1 block text-[10.5px] text-ink/40">{hint}</span> : null}
    </label>
  );
}

export function Area({
  label,
  name,
  defaultValue = '',
  rows = 4,
  hint,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  rows?: number;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink/50">{label}</span>
      <textarea name={name} defaultValue={defaultValue} rows={rows} className={`${inputClass} resize-y`} />
      {hint ? <span className="mt-1 block text-[10.5px] text-ink/40">{hint}</span> : null}
    </label>
  );
}

export function Toggle({
  label,
  name,
  defaultChecked = false,
}: {
  label: string;
  name: string;
  defaultChecked?: boolean;
}) {
  return (
    <label className="flex items-center gap-2 pt-4">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="h-3.5 w-3.5" />
      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink/60">{label}</span>
    </label>
  );
}

export function SaveRow({ label = 'Save' }: { label?: string }) {
  return (
    <div className="flex items-center gap-3 pt-2">
      <button type="submit" className="bg-ink px-3.5 py-2 text-[12px] text-cloud hover:bg-[#2563eb] hover:text-ink">
        {label}
      </button>
      <span className="text-[11px] text-ink/40">Saving revalidates the public pages.</span>
    </div>
  );
}
