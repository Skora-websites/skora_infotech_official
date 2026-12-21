import type { ReactNode } from 'react';

type Block = { heading: string; items: string[] };

function parse(body: string): Block[] {
  return body
    .split(/\n(?=## )/)
    .map((chunk) => {
      const lines = chunk.trim().split('\n');
      const heading = lines[0]?.startsWith('## ') ? lines[0].replace(/^##\s*/, '') : '';
      const content = heading ? lines.slice(1) : lines;
      const items = content.join('\n').split(/\n{2,}/).filter(Boolean);
      return { heading, items };
    })
    .filter((block) => block.items.length || block.heading);
}

function renderText(text: string): ReactNode {
  const parts = text.split(/([^\s@]+@[^\s@]+\.[a-z]{2,})/i);
  return parts.map((part, i) =>
    /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(part) ? (
      <a key={i} href={`mailto:${part}`} className="underline decoration-accent underline-offset-4 hover:text-accent">
        {part}
      </a>
    ) : (
      part
    ),
  );
}

export function LegalPage({
  eyebrow,
  title,
  updated,
  body,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  body: string;
}) {
  const blocks = parse(body);

  return (
    <>
      <section className="band-dark relative overflow-hidden border-b border-[var(--line)] pt-[124px] pb-12 md:pt-[136px] md:pb-14">
        <div
          aria-hidden="true"
          className="dot-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_top_right,#000_10%,transparent_65%)]"
        />
        <div className="container-x relative">
          <span className="pill !text-[11px]">{eyebrow}</span>
          <h1
            className="mt-7 max-w-[54rem] font-display text-[clamp(2.9rem,11.6vw,4.1rem)] font-bold uppercase leading-[1.02] tracking-[-0.025em] md:mt-5 md:text-[clamp(2.4rem,5.4vw,4.6rem)] md:leading-[0.88] md:tracking-[-0.04em]"
            style={{ fontStretch: '82%' }}
          >
            {title}
          </h1>
          <p className="mono mt-5 text-muted">{updated}</p>
        </div>
      </section>

      <section className="bg-canvas py-14 md:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[0.32fr_0.68fr] lg:gap-16">
          <aside className="self-start lg:sticky lg:top-[90px]">
            <div className="surface p-5">
              <p className="mono text-muted">On this page</p>
              <ol className="mt-4 space-y-2.5">
                {blocks.map((block, i) => (
                  <li key={block.heading} className="flex items-baseline gap-3">
                    <span className="mono text-[9px] text-accent">{String(i + 1).padStart(2, '0')}</span>
                    <a
                      href={`#section-${i + 1}`}
                      className="text-[12.5px] leading-snug text-body/55 transition-colors hover:text-body"
                    >
                      {block.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          <div className="max-w-[44rem]">
            {blocks.map((block, i) => (
              <section
                key={block.heading}
                id={`section-${i + 1}`}
                className="surface mb-4 scroll-mt-24 p-6 md:p-7"
              >
                <div className="flex items-start gap-4">
                  <span className="mono mt-1 text-[10px] text-accent">{String(i + 1).padStart(2, '0')}.</span>
                  <h2 className="font-display text-[clamp(1.2rem,1.9vw,1.55rem)] font-semibold uppercase leading-tight tracking-[-0.03em]">
                    {block.heading}
                  </h2>
                </div>
                <div className="mt-4 pl-0 md:pl-8">
                  {block.items.map((item) =>
                    item.startsWith('- ') ? (
                      <ul key={item} className="mt-4 space-y-2">
                        {item
                          .split('\n')
                          .filter((line) => line.startsWith('- '))
                          .map((line) => (
                            <li key={line} className="flex gap-2.5 text-[14px] leading-relaxed text-body/60">
                              <span className="mt-2 inline-block h-1 w-1 shrink-0 rounded-full bg-accent" />
                              {renderText(line.replace(/^-\s*/, ''))}
                            </li>
                          ))}
                      </ul>
                    ) : (
                      <p key={item} className="mt-3 text-[14px] leading-[1.75] text-body/60">
                        {renderText(item)}
                      </p>
                    ),
                  )}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
