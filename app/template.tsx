'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useState, type ReactNode } from 'react';

/** Fades each route in unless the pivot menu is already sweeping it into view. */
export default function Template({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const [viaPivotMenu] = useState(
    () => typeof document !== 'undefined' && document.body.classList.contains('menu-open'),
  );

  if (reduce || viaPivotMenu) return <>{children}</>;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
