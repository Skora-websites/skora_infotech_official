'use client';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="bg-[#08111f] text-[#edf2f9] antialiased">
        <main className="mx-auto flex min-h-screen max-w-[42rem] flex-col justify-center px-6 py-16">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#ff5a1f]">Service unavailable</p>
          <h1 className="mt-4 font-sans text-3xl font-bold uppercase tracking-[-0.03em]">
            Unable to load site data.
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-[#edf2f9]/70">
            The application could not reach its database. Check that MySQL is running and try again.
          </p>
          <div className="mt-7">
            <button
              type="button"
              onClick={reset}
              className="border border-[#edf2f9]/25 bg-[#ff5a1f] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#08111f]"
            >
              Try again
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}
