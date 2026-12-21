'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import { NAV } from '@/lib/nav';
import { ArrowUpRight, Plus, Minus } from '@/components/ui/icons';
import type { Service, SiteSettings } from '@/lib/types';

/**
 * Fullscreen menu that swings in around the bottom-left corner of the viewport.
 *
 * The page is pinned to the current scroll offset and rotates the other way on
 * the same pivot, so the two surfaces read as one rigid sheet. On route clicks,
 * the menu stays closed over the screen until the new page has rendered (not
 * the loading skeleton), then swings open directly onto the new page.
 */
export function PivotMenu({ services, settings }: { services: Service[]; settings: SiteSettings }) {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [pendingHref, setPendingHref] = useState<string | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLElement | null>(null);
  const savedScroll = useRef(0);
  const closeTimer = useRef<number | null>(null);
  const navigatingRef = useRef(false);
  const pathname = usePathname();
  const router = useRouter();
  const prevPathRef = useRef(pathname);

  const finishClose = useCallback((restoreScroll = true) => {
    const page = pageRef.current;
    if (page) {
      page.classList.remove('is-pinned');
      page.style.top = '';
      page.style.transformOrigin = '';
    }
    document.body.classList.remove('menu-lock');
    document.body.style.paddingRight = '';
    const targetY = restoreScroll ? savedScroll.current : 0;
    window.scrollTo({ top: targetY, left: 0, behavior: 'instant' as ScrollBehavior });
    window.dispatchEvent(new Event('cf:unlock'));
    window.dispatchEvent(new CustomEvent('cf:restore', { detail: targetY }));
    pageRef.current = null;
    closeTimer.current = null;
  }, []);

  const openMenu = useCallback(() => {
    const page = document.getElementById('page');
    if (!page) return;

    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }

    if (!document.body.classList.contains('menu-lock')) {
      savedScroll.current = window.scrollY;
      const scrollbar = window.innerWidth - document.documentElement.clientWidth;
      if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
      page.style.top = `-${savedScroll.current}px`;
      page.style.transformOrigin = `0 ${savedScroll.current + window.innerHeight}px`;
      page.classList.add('is-pinned');
      pageRef.current = page;
      document.body.classList.add('menu-lock');
      window.dispatchEvent(new Event('cf:lock'));
    }

    navigatingRef.current = false;
    setPendingHref(null);
    setOpen(true);
    // Next frame, so the pinned page starts from its resting transform.
    requestAnimationFrame(() => document.body.classList.add('menu-open', 'open'));
  }, []);

  const closeMenu = useCallback(
    (restoreScroll = true) => {
      navigatingRef.current = false;
      setPendingHref(null);
      document.body.classList.remove('menu-open', 'open');
      setOpen(false);
      setServicesOpen(false);
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
      closeTimer.current = window.setTimeout(() => finishClose(restoreScroll), reduce ? 220 : 710);
      toggleRef.current?.focus({ preventScroll: true });
    },
    [finishClose],
  );

  // Prefetch top-level routes as soon as the menu opens so transitions are instant.
  useEffect(() => {
    if (!open) return;
    for (const item of NAV) router.prefetch(item.href);
    router.prefetch('/contact');
  }, [open, router]);

  useEffect(() => {
    if (!open || !servicesOpen) return;
    for (const service of services) router.prefetch(`/services/${service.slug}`);
  }, [open, servicesOpen, services, router]);

  // Wait for the new route (and its Suspense loading fallback, if any) before swinging open.
  useEffect(() => {
    if (pathname === prevPathRef.current) return;
    prevPathRef.current = pathname;

    if (!navigatingRef.current) return;

    const mainEl = document.getElementById('main');
    let settled = false;
    let observer: MutationObserver | null = null;
    let safetyTimer = 0;

    const revealNewPage = () => {
      if (settled) return;
      settled = true;
      observer?.disconnect();
      window.clearTimeout(safetyTimer);

      const page = pageRef.current;
      if (page) {
        page.style.top = '0px';
        page.style.transformOrigin = `0 ${window.innerHeight}px`;
      }

      requestAnimationFrame(() => {
        requestAnimationFrame(() => closeMenu(false));
      });
    };

    const isLoadingSkeleton = () => Boolean(mainEl?.querySelector('[role="status"]'));

    if (!isLoadingSkeleton()) {
      revealNewPage();
    } else if (mainEl) {
      observer = new MutationObserver(() => {
        if (!isLoadingSkeleton()) revealNewPage();
      });
      observer.observe(mainEl, { childList: true, subtree: true });
      safetyTimer = window.setTimeout(revealNewPage, 3500);
    } else {
      revealNewPage();
    }

    return () => {
      settled = true;
      observer?.disconnect();
      window.clearTimeout(safetyTimer);
    };
  }, [pathname, closeMenu]);

  const handleLinkClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>, href: string) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
        return;
      }

      if (href === pathname) {
        event.preventDefault();
        closeMenu(false);
        return;
      }

      // Let <Link> navigate while keeping the menu closed over the screen until the new page is ready.
      navigatingRef.current = true;
      setPendingHref(href);
    },
    [pathname, closeMenu],
  );

  // Close when navigating back/forward with browser history.
  useEffect(() => {
    if (!open) return;
    const onPopState = () => closeMenu();
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [open, closeMenu]);

  // Esc to close, Tab stays inside the panel.
  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const focusables = [
      toggleRef.current,
      ...(panel ? Array.from(panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')) : []),
    ].filter((el): el is HTMLElement => Boolean(el));
    (panel?.querySelector<HTMLElement>('a[href]') ?? focusables[0])?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu();
        return;
      }
      if (event.key !== 'Tab' || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, closeMenu]);

  // Keep the closed panel out of the tab order.
  useEffect(() => {
    if (panelRef.current) panelRef.current.inert = !open;
  }, [open]);

  useEffect(() => {
    return () => {
      if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
      const page = pageRef.current;
      if (page) {
        page.classList.remove('is-pinned');
        page.style.top = '';
        page.style.transformOrigin = '';
      }
      document.body.classList.remove('menu-open', 'open', 'menu-lock');
      document.body.style.paddingRight = '';
      window.dispatchEvent(new Event('cf:unlock'));
    };
  }, []);

  if (pathname?.startsWith('/admin')) return null;

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        onClick={() => (open ? closeMenu() : openMenu())}
        aria-expanded={open}
        aria-controls="pivot-menu"
        className="menu-toggle"
      >
        <span className="menu-toggle-mark" aria-hidden="true">
          <span />
          <span />
        </span>
        {open ? 'Close' : 'Menu'}
      </button>

      <div
        id="pivot-menu"
        ref={panelRef}
        data-lenis-prevent
        className="pivot-menu menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!open}
      >
        <div className="pivot-menu-scroll" data-lenis-prevent>
          <div className="container-x flex min-h-[100svh] flex-col justify-between gap-8 py-5 md:gap-10 md:py-9">
            <div className="flex min-h-[36px] items-center justify-between gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/skora-wordmark-light.png" alt="SKORA" className="h-[18px] w-auto sm:h-[22px]" />
              <p className="menu-meta mono hidden text-cloud/55 sm:block">
                {settings.city || 'Noida'} · {settings.hours || 'Mon–Fri'}
              </p>
            </div>

            <nav aria-label="Fullscreen" className="py-4">
              <ul>
                {NAV.map((item, index) => {
                  const isServices = item.href === '/services';
                  const isPending = pendingHref === item.href;
                  return (
                    <li key={item.href} className="border-b border-cloud/10">
                      <div className="flex items-center gap-4">
                        <Link
                          href={item.href}
                          onClick={(event) => handleLinkClick(event, item.href)}
                          className={`pivot-link group flex min-h-[64px] flex-1 items-center gap-4 py-2 transition-colors md:min-h-[84px] ${
                            isPending ? 'text-accent' : ''
                          }`}
                          style={{ '--i': index } as CSSProperties}
                        >
                          <span className="mono w-7 shrink-0 text-[10px] text-cloud/45">{item.number}</span>
                          <span className="pivot-link-label">{item.label}</span>
                          {!isServices ? (
                            <ArrowUpRight className="ml-auto h-5 w-5 text-accent opacity-50 transition-all duration-300 sm:-translate-x-2 sm:opacity-0 sm:group-hover:translate-x-0 sm:group-hover:opacity-100" />
                          ) : null}
                        </Link>
                        {isServices ? (
                          <button
                            type="button"
                            onClick={() => setServicesOpen((value) => !value)}
                            aria-expanded={servicesOpen}
                            aria-controls="menu-services"
                            aria-label={servicesOpen ? 'Collapse services list' : 'Expand services list'}
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-cloud/20 text-cloud/70 transition-colors hover:border-accent hover:text-accent"
                          >
                            {servicesOpen ? <Minus /> : <Plus />}
                          </button>
                        ) : null}
                      </div>

                      {isServices && servicesOpen ? (
                        <div
                          id="menu-services"
                          className="grid grid-cols-2 gap-x-3.5 gap-y-5 pb-7 sm:gap-x-5 sm:gap-y-7 sm:pb-8 lg:grid-cols-3"
                        >
                          <div className="col-span-2 lg:col-span-3">
                            <Link
                              href="/services"
                              onClick={(event) => handleLinkClick(event, '/services')}
                              className="inline-flex min-h-[36px] items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-cloud/70 transition-colors hover:text-accent"
                            >
                              All services overview
                              <ArrowUpRight className="h-4 w-4" />
                            </Link>
                          </div>
                          {services.map((service, i) => {
                            const href = `/services/${service.slug}`;
                            return (
                              <Link
                                key={service.slug}
                                href={href}
                                onClick={(event) => handleLinkClick(event, href)}
                                className="submenu-link group block"
                                style={{ '--i': i } as CSSProperties}
                              >
                                <div className="relative aspect-[16/9] overflow-hidden rounded-[var(--radius)] border border-cloud/10 bg-ink">
                                  <Image
                                    src={`/images/services/${service.slug}.jpg`}
                                    alt=""
                                    fill
                                    sizes="(max-width: 1024px) 50vw, 33vw"
                                    className="object-cover opacity-70 transition duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
                                  />
                                  <span className="mono absolute left-2 top-2 rounded-full bg-ink/70 px-2 py-0.5 text-[9px] tracking-[0.14em] text-cloud/70 backdrop-blur-sm sm:left-2.5 sm:top-2.5 sm:py-1">
                                    {String(i + 1).padStart(2, '0')}
                                  </span>
                                </div>
                                <div className="mt-2.5 flex items-start justify-between gap-2 sm:mt-3 sm:gap-3">
                                  <span className="font-display text-[13px] uppercase leading-[1.12] tracking-[-0.01em] text-cloud transition-colors group-hover:text-accent sm:text-[16px] md:text-[17.5px]">
                                    {service.card_title || service.title}
                                  </span>
                                  <ArrowUpRight className="mt-0.5 hidden h-4 w-4 shrink-0 text-cloud/30 transition-colors group-hover:text-accent sm:block" />
                                </div>
                                <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-cloud/45 transition-colors group-hover:text-cloud/70 sm:mt-1.5 sm:text-[12.5px]">
                                  {service.summary}
                                </p>
                              </Link>
                            );
                          })}
                        </div>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex flex-col gap-5 border-t border-cloud/10 pt-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <p className="mono text-cloud/45">Direct</p>
                  <p className="mono text-[10px] text-cloud/45 sm:hidden">
                    {settings.city || 'Noida'} · {settings.hours || 'Mon–Fri'}
                  </p>
                </div>
                <a
                  href={`mailto:${settings.email}`}
                  className="mt-2 block text-[15px] text-cloud/80 transition-colors hover:text-accent"
                >
                  {settings.email}
                </a>
                <a
                  href={`tel:${settings.phone?.replace(/\s/g, '')}`}
                  className="mt-1 block text-[13px] text-cloud/60 transition-colors hover:text-accent"
                >
                  {settings.phone}
                </a>
              </div>
              <Link
                href="/contact"
                onClick={(event) => handleLinkClick(event, '/contact')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-cloud px-6 font-mono text-[11px] uppercase tracking-[0.06em] text-ink transition-colors hover:bg-white"
              >
                {settings.hero_cta_label || 'Start a project'}
                <ArrowUpRight />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
