'use client';

import { useState } from 'react';
import { ArrowUpRight } from '@/components/ui/icons';

export function ShareButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* user dismissed the share sheet */
    }
  }

  return (
    <button type="button" onClick={share} className="link-underline text-body/60">
      {copied ? 'Link copied' : 'Share'}
      <ArrowUpRight />
    </button>
  );
}
