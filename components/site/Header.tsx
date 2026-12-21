'use client';

import { motion, useReducedMotion, useScroll } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { isPastHero } from '@/lib/utils';

function expectsDarkHero(pathname: string | null): boolean {
  if (!pathname) return false;
  return (
    !pathname.startsWith('/services/') &&
    !pathname.startsWith('/work/') &&
    !pathname.startsWith('/blog/') &&
    !pathname.startsWith('/admin')
  );
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [darkHero, setDarkHero] = useState(() => expectsDarkHero(pathname));
  const [hidden, setHidden] = useState(false);
  const prevScroll = useRef(0);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    prevScroll.current = window.scrollY;
    const update = () => {
      const y = window.scrollY;
      const hero = document.querySelector<HTMLElement>('#main section:first-of-type');
      const rect = hero ? hero.getBoundingClientRect() : null;
      const heroTop = rect ? rect.top + y : null;
      setScrolled(isPastHero(rect ? rect.bottom : null, y));
      setDarkHero(
        Boolean(
          hero &&
            heroTop !== null &&
            heroTop <= 10 &&
            (hero.classList.contains('band-dark') || hero.classList.contains('bg-ink')),
        ),
      );
      if (y > 320 && y > prevScroll.current + 3) setHidden(true);
      else if (y < prevScroll.current - 3 || y < 140) setHidden(false);
      prevScroll.current = y;
    };
    const frame = requestAnimationFrame(update);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [pathname]);

  const useLightWordmark = !scrolled && darkHero;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-accent"
        style={{ scaleX: scrollYProgress }}
      />
      <motion.header
        className="site-header fixed inset-x-0 top-0 z-50"
        animate={reduce ? undefined : { y: hidden ? '-100%' : '0%' }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <div
          className={`transition-[background-color,border-color,backdrop-filter] duration-500 ${
            scrolled ? 'border-b border-[var(--line)] bg-canvas/90 backdrop-blur-md' : 'bg-transparent'
          }`}
        >
          <div className="container-x flex h-[62px] items-center justify-between gap-6">
            <Link href="/" className="group flex items-center gap-2.5" aria-label="SKORA — home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={useLightWordmark ? '/images/skora-wordmark-light.png' : '/images/skora-wordmark.png'}
                alt="SKORA"
                className="h-[18px] w-auto transition-transform duration-500 ease-out group-hover:-rotate-2 group-hover:scale-105 sm:h-[22px]"
              />
            </Link>
          </div>
        </div>
      </motion.header>
    </>
  );
}
