export default function Loading() {
  return (
    <div role="status" aria-live="polite" className="pt-[112px] pb-24">
      <span className="sr-only">Loading page…</span>
      <div className="container-x">
        <div className="h-3 w-28 animate-pulse rounded-full bg-body/15" />
        <div className="mt-8 h-[clamp(2.4rem,6vw,4rem)] w-[min(34rem,90%)] animate-pulse rounded-[var(--radius)] bg-body/15" />
        <div className="mt-4 h-[clamp(2.4rem,6vw,4rem)] w-[min(22rem,60%)] animate-pulse rounded-[var(--radius)] bg-body/[0.09]" />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="surface h-40 animate-pulse" />
          ))}
        </div>
      </div>
    </div>
  );
}
