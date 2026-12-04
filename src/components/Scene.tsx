import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { EASE } from './fx';

/**
 * A page section with a smooth one-shot entrance reveal.
 * Uses GPU-composited opacity + small y-offset (no scroll-linked scale feedback loop)
 * so scrolling stays 100% steady and jitter-free.
 */
export default function Scene({ id, children, className = '' }: { id: string; children: ReactNode; className?: string }) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.65, ease: EASE }}
      className={`relative scroll-mt-16 py-16 sm:py-24 ${className}`}
    >
      {children}
    </motion.section>
  );
}
