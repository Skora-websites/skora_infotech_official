export function PageIntro({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <section className="band-dark relative overflow-hidden border-b border-[var(--line)] pt-[124px] pb-12 md:pt-[136px] md:pb-14">
      <div
        aria-hidden="true"
        className="dot-grid pointer-events-none absolute inset-0 opacity-[0.35] [mask-image:radial-gradient(ellipse_at_top_right,#000_10%,transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="glow pointer-events-none absolute -right-32 -top-40 h-[26rem] w-[26rem] opacity-60"
      />
      <div className="container-x relative">
        <span className="pill !text-[11px]">{eyebrow}</span>
        <h1
          className="mt-7 max-w-[54rem] font-display text-[clamp(2.9rem,11.6vw,4.1rem)] font-bold uppercase leading-[1.02] tracking-[-0.025em] md:mt-5 md:text-[clamp(2.4rem,5.4vw,4.6rem)] md:leading-[0.88] md:tracking-[-0.04em]"
          style={{ fontStretch: '82%' }}
        >
          {title}
        </h1>
        {intro ? (
          <p className="mt-6 max-w-[38rem] text-[17.5px] leading-[1.68] text-body/75 md:text-[clamp(1rem,1.25vw,1.15rem)] md:leading-[1.6]">
            {intro}
          </p>
        ) : null}
      </div>
    </section>
  );
}
