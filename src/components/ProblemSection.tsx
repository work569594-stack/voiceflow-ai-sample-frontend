import { motion } from 'framer-motion';
import { PROBLEM_ITEMS } from '../data/siteData';
import { VF_EASE, VF_VIEWPORT } from '../lib/motion';

export function ProblemSection() {
  return (
    <section
      id="problem"
      className="relative bg-[#000000] text-[#FEFDF5] py-20 lg:py-28 border-t border-[#222227]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky editorial headline on desktop */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VF_VIEWPORT}
            transition={{ duration: 0.6, ease: VF_EASE }}
            className="lg:col-span-5 lg:sticky lg:top-[108px]"
          >
            <p className="font-mono-vf text-[13px] text-[#00E3AA]">
              02. Where front desks lose time
            </p>
            <h2 className="mt-4 font-display-vf font-extrabold uppercase text-[#FEFDF5] text-[clamp(2.6rem,5.4vw,4.7rem)] leading-[0.93]">
              Every unanswered call interrupts a customer moment.
            </h2>
            <p className="mt-6 text-[18px] leading-[1.6] text-[#A7A7A9] max-w-[44ch]">
              Most businesses do not struggle with complex requests—they struggle with
              handling routine calls consistently while taking care of the people already
              in front of them.
            </p>
            <div className="mt-10 pt-6 border-t border-[#25252B] flex items-baseline gap-4">
              <span className="font-display-vf text-[44px] font-bold text-[#00E3AA] leading-none tabular-nums">
                06
              </span>
              <span className="text-[14px] text-[#A7A7A9] leading-snug max-w-[26ch]">
                Everyday bottlenecks VoiceFlow AI is designed to take off your reception desk.
              </span>
            </div>
          </motion.div>

          {/* Hairline-divided editorial ledger (no repetitive card boxes) */}
          <div className="lg:col-span-7 border-t border-[#3D3D46]">
            {PROBLEM_ITEMS.map((item, idx) => (
              <motion.article
                key={item.index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VF_VIEWPORT}
                transition={{ duration: 0.5, delay: idx * 0.04, ease: VF_EASE }}
                className="group py-7 lg:py-8 border-b border-[#25252B] hover:border-[#00E3AA]/60 transition-colors duration-200 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
              >
                <div className="sm:col-span-2 flex items-baseline justify-between sm:block">
                  <span className="font-mono-vf text-[13px] text-[#A7A7A9] group-hover:text-[#00E3AA] transition-colors">
                    {item.index}
                  </span>
                </div>
                <div className="sm:col-span-7">
                  <h3 className="font-display-vf font-bold text-[28px] lg:text-[32px] text-[#FEFDF5] tracking-[-0.01em] leading-tight">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[16px] leading-[1.6] text-[#A7A7A9]">
                    {item.description}
                  </p>
                </div>
                <div className="sm:col-span-3 sm:text-right">
                  <span className="font-mono-vf text-[12px] text-[#BEE595]">
                    {item.consequence}
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
