import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { VF_EASE } from '../../lib/motion';

interface KineticWordProps {
  words: string[];
  intervalMs?: number;
  className?: string;
  accentUnderline?: boolean;
}

export function KineticWord({
  words,
  intervalMs = 2900,
  className = '',
  accentUnderline = false,
}: KineticWordProps) {
  const prefersReducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion || words.length <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [intervalMs, prefersReducedMotion, words.length]);

  // Pick longest word to reserve stable horizontal space and avoid layout shift
  const longestWord = words.reduce((a, b) => (a.length >= b.length ? a : b), words[0] ?? '');
  const activeWord = words[index] ?? words[0];

  if (prefersReducedMotion) {
    return (
      <span className={`inline-block relative ${className}`}>
        <span>{activeWord}</span>
        {accentUnderline && (
          <span
            aria-hidden="true"
            className="block h-[3px] w-full bg-[#00E3AA] mt-1"
          />
        )}
      </span>
    );
  }

  return (
    <span className={`inline-grid align-baseline overflow-hidden ${className}`}>
      {/* Invisible sizer keeps sentence width locked so surrounding copy never shifts */}
      <span
        aria-hidden="true"
        className="invisible col-start-1 row-start-1 whitespace-nowrap pb-[0.08em]"
      >
        {longestWord}
      </span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={activeWord}
          initial={{ y: '92%', opacity: 0, filter: 'blur(6px)' }}
          animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: '-92%', opacity: 0, filter: 'blur(6px)' }}
          transition={{ duration: 0.55, ease: VF_EASE }}
          className="col-start-1 row-start-1 whitespace-nowrap pb-[0.08em] will-change-transform"
        >
          {activeWord}
        </motion.span>
      </AnimatePresence>
      {accentUnderline && (
        <motion.span
          aria-hidden="true"
          className="col-start-1 row-start-1 self-end h-[3px] bg-[#00E3AA] origin-left"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.55, ease: VF_EASE }}
        />
      )}
    </span>
  );
}
