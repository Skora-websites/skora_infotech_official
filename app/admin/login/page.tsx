import type { Metadata } from 'next';
import { login } from '@/lib/actions/auth';

export const metadata: Metadata = {
  title: 'Admin login — SKORA',
  robots: { index: false, follow: false },
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="mx-auto mt-[12vh] max-w-[380px] border border-[var(--line-ink)] bg-white p-7">
      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink/40">SKORA</p>
      <h1 className="mt-2 font-display text-[22px] font-bold uppercase tracking-[-0.02em]">Admin login</h1>
      <p className="mt-2 text-[12.5px] text-ink/50">Sign in to manage content and leads.</p>

      <form action={login} className="mt-6 space-y-4">
        <input type="hidden" name="next" value={params.next || '/admin'} />
        <div>
          <label htmlFor="email" className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink/50">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="username"
            className="mt-1 w-full border border-ink/20 px-3 py-2 text-[13px] outline-none focus:border-ink"
          />
        </div>
        <div>
          <label htmlFor="password" className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink/50">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className="mt-1 w-full border border-ink/20 px-3 py-2 text-[13px] outline-none focus:border-ink"
          />
        </div>
        {params.error ? (
          <p role="alert" className="font-mono text-[11px] text-[#b42318]">
            {params.error === 'db'
              ? 'Database is unavailable. Start MySQL and try again.'
              : 'Email or password is incorrect.'}
          </p>
        ) : null}
        <button type="submit" className="w-full bg-ink px-3 py-2.5 text-[12px] font-medium text-cloud hover:bg-[#2563eb] hover:text-ink">
          Sign in
        </button>
      </form>
    </div>
  );
}
