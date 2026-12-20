import { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export type WaveformMode = 'idle' | 'listening' | 'speaking' | 'paused';

interface AudioWaveformProps {
  mode: WaveformMode;
  bars?: number;
  height?: number;
  tone?: 'dark' | 'light';
  accentColor?: string;
  className?: string;
}

export function AudioWaveform({
  mode,
  bars = 36,
  height = 48,
  tone = 'dark',
  accentColor,
  className = '',
}: AudioWaveformProps) {
  const prefersReducedMotion = useReducedMotion();

  const barProfiles = useMemo(() => {
    return Array.from({ length: bars }, (_, idx) => {
      const normalized = idx / Math.max(bars - 1, 1);
      const envelope = Math.sin(normalized * Math.PI);
      const harmonic = 0.5 + 0.5 * Math.sin(idx * 1.15);
      const secondary = 0.5 + 0.5 * Math.cos(idx * 0.65);
      const baseHeight = Math.max(0.14, (0.28 + 0.72 * envelope) * (0.45 + 0.55 * harmonic));
      const peakHeight = Math.max(0.22, (0.35 + 0.65 * envelope) * (0.55 + 0.45 * secondary));
      const duration = 0.75 + (idx % 5) * 0.14;
      const delay = (idx % 9) * 0.06;
      return { baseHeight, peakHeight, duration, delay };
    });
  }, [bars]);

  const activeColor =
    accentColor ??
    (mode === 'speaking'
      ? '#00E3AA'
      : mode === 'listening'
        ? tone === 'dark'
          ? '#FEFDF5'
          : '#000000'
        : tone === 'dark'
          ? '#525258'
          : '#C6C2B0');

  return (
    <div
      className={`flex items-center justify-between gap-[3px] w-full ${className}`}
      style={{ height }}
      aria-hidden="true"
    >
      {barProfiles.map((bar, idx) => {
        const restingScale =
          mode === 'paused' ? 0.16 : mode === 'idle' ? Math.max(0.18, bar.baseHeight * 0.42) : bar.baseHeight;

        const targetScale =
          prefersReducedMotion || mode === 'paused'
            ? restingScale
            : mode === 'idle'
              ? [restingScale, restingScale * 1.38, restingScale]
              : mode === 'listening'
                ? [bar.baseHeight * 0.35, bar.baseHeight * 0.85, bar.baseHeight * 0.35]
                : [bar.baseHeight * 0.4, bar.peakHeight, bar.baseHeight * 0.4];

        const barDuration = mode === 'idle' ? bar.duration * 2.4 : bar.duration;

        return (
          <motion.span
            key={idx}
            className="flex-1 rounded-[1px] h-full origin-center"
            style={{ backgroundColor: activeColor }}
            animate={{ scaleY: targetScale }}
            transition={
              prefersReducedMotion || mode === 'paused'
                ? { duration: 0.25 }
                : {
                    duration: barDuration,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: bar.delay,
                  }
            }
          />
        );
      })}
    </div>
  );
}
