import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROCESS_STEPS } from '../data/siteData';
import { VF_EASE, VF_VIEWPORT } from '../lib/motion';

export function HowItWorks() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = PROCESS_STEPS[activeIndex] ?? PROCESS_STEPS[0];

  return (
    <section
      id="how-it-works"
      className="relative bg-[#FEFDF5] text-[#000000] py-20 lg:py-28 border-t border-[#E6E3D3]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VF_VIEWPORT}
            transition={{ duration: 0.6, ease: VF_EASE }}
          >
            <p className="font-mono-vf text-[13px] text-[#525258]">
              03. How it works
            </p>
            <h2 className="mt-3 font-display-vf font-extrabold uppercase text-[#000000] text-[clamp(2.6rem,5.4vw,4.7rem)] leading-[0.93]">
              From ring to readable summary.
            </h2>
          </motion.div>

          <p className="text-[16px] leading-relaxed text-[#525258] max-w-[40ch]">
            Every call follows a dependable sequence so callers receive quick answers and
            your team always knows what happened.
          </p>
        </div>

        {/* Interactive step sequence */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Stepper list */}
          <div className="lg:col-span-6 relative">
            {/* Vertical progress track */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute left-[19px] top-6 bottom-6 w-[1px] bg-[#E6E3D3]"
            />
            <motion.div
              aria-hidden="true"
              className="hidden sm:block absolute left-[19px] top-6 w-[1px] bg-[#000000] origin-top"
              animate={{
                height: `${(activeIndex / Math.max(PROCESS_STEPS.length - 1, 1)) * 84}%`,
              }}
              transition={{ duration: 0.35, ease: VF_EASE }}
            />

            <ol className="space-y-1">
              {PROCESS_STEPS.map((step, idx) => {
                const isActive = idx === activeIndex;
                const isPast = idx < activeIndex;
                return (
                  <li key={step.index}>
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-current={isActive ? 'step' : undefined}
                      className={`w-full text-left py-4 px-3 sm:px-0 flex items-start gap-5 transition-colors cursor-pointer ${
                        isActive ? 'text-[#000000]' : 'text-[#525258] hover:text-[#000000]'
                      }`}
                    >
                      <span
                        className={`relative z-10 w-10 h-10 shrink-0 flex items-center justify-center font-mono-vf text-[12px] border transition-colors ${
                          isActive
                            ? 'bg-[#000000] text-[#00E3AA] border-[#000000]'
                            : isPast
                              ? 'bg-[#00E3AA] text-[#000000] border-[#00E3AA]'
                              : 'bg-[#FEFDF5] text-[#525258] border-[#D4D0BE]'
                        }`}
                      >
                        {step.index}
                      </span>
                      <div className="pt-0.5 flex-1">
                        <div className="flex items-baseline justify-between gap-4">
                          <span className="font-display-vf font-bold text-[24px] lg:text-[26px] leading-tight">
                            {step.title}
                          </span>
                          <span className="hidden sm:inline font-mono-vf text-[11px] text-[#525258] whitespace-nowrap">
                            {step.signal}
                          </span>
                        </div>
                        <p className="mt-1 text-[15px] leading-relaxed">
                          {step.summary}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Focused step detail panel */}
          <div className="lg:col-span-6 lg:sticky lg:top-[108px]">
            <div className="bg-[#000000] text-[#FEFDF5] p-7 sm:p-10 border border-[#222227]">
              <div className="flex items-center justify-between gap-4 pb-6 border-b border-[#25252B]">
                <span className="font-mono-vf text-[12px] text-[#00E3AA]">
                  Step {current.index} of 06
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        prev === 0 ? PROCESS_STEPS.length - 1 : prev - 1
                      )
                    }
                    className="px-3 py-1.5 text-[12px] font-medium border border-[#3D3D46] text-[#FEFDF5] hover:border-[#00E3AA] transition-colors cursor-pointer"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) => (prev + 1) % PROCESS_STEPS.length)
                    }
                    className="px-3 py-1.5 text-[12px] font-medium bg-[#00E3AA] text-[#000000] hover:bg-[#FEFDF5] transition-colors cursor-pointer"
                  >
                    Next step
                  </button>
                </div>
              </div>

              <div className="min-h-[210px] pt-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.index}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25, ease: VF_EASE }}
                  >
                    <p className="font-mono-vf text-[12px] text-[#BEE595]">
                      {current.signal}
                    </p>
                    <h3 className="mt-3 font-display-vf font-extrabold uppercase text-[38px] sm:text-[46px] leading-[0.95] text-[#FEFDF5]">
                      {current.title}
                    </h3>
                    <p className="mt-5 text-[17px] leading-[1.65] text-[#A7A7A9]">
                      {current.detail}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Clean segmented progress bar */}
              <div className="mt-8 grid grid-cols-6 gap-2" aria-hidden="true">
                {PROCESS_STEPS.map((s, idx) => (
                  <button
                    key={s.index}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Go to step ${s.index}: ${s.title}`}
                    className="h-2 py-0.5 cursor-pointer group"
                  >
                    <span
                      className={`block h-[3px] w-full transition-colors ${
                        idx <= activeIndex
                          ? 'bg-[#00E3AA]'
                          : 'bg-[#3D3D46] group-hover:bg-[#A7A7A9]'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
