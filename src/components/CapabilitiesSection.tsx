import { useState } from 'react';
import { motion } from 'framer-motion';
import { CAPABILITIES, type CapabilityGroup } from '../data/siteData';
import { VF_EASE, VF_VIEWPORT } from '../lib/motion';

const FILTER_TABS: { id: CapabilityGroup; label: string }[] = [
  { id: 'all', label: 'All capabilities' },
  { id: 'conversation', label: 'Conversation' },
  { id: 'knowledge', label: 'Knowledge' },
  { id: 'workflow', label: 'Coordination' },
];

export function CapabilitiesSection() {
  const [group, setGroup] = useState<CapabilityGroup>('all');

  const visibleItems =
    group === 'all' ? CAPABILITIES : CAPABILITIES.filter((c) => c.category === group);

  return (
    <section
      id="features"
      className="relative bg-[#101010] text-[#FEFDF5] py-20 lg:py-28 border-t border-[#25252B]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VF_VIEWPORT}
            transition={{ duration: 0.6, ease: VF_EASE }}
          >
            <p className="font-mono-vf text-[13px] text-[#00E3AA]">
              04. Core capabilities
            </p>
            <h2 className="mt-3 font-display-vf font-extrabold uppercase text-[#FEFDF5] text-[clamp(2.6rem,5.4vw,4.7rem)] leading-[0.93]">
              Built for the everyday realities of reception.
            </h2>
          </motion.div>

          {/* Interactive segmented filter bar */}
          <div
            role="tablist"
            aria-label="Filter capabilities"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#000000] border border-[#3D3D46] rounded-[4px] self-start lg:self-end"
          >
            {FILTER_TABS.map((tab) => {
              const active = group === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setGroup(tab.id)}
                  className={`px-3.5 py-2 text-[13px] font-medium rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#00E3AA] text-[#000000]'
                      : 'text-[#A7A7A9] hover:text-[#FEFDF5]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric bento-style grid with crisp hairline borders */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#25252B] border border-[#25252B]">
          {visibleItems.map((item, idx) => {
            const isWide = group === 'all' && item.span === 'wide';
            return (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VF_VIEWPORT}
                transition={{ duration: 0.45, delay: idx * 0.03, ease: VF_EASE }}
                className={`bg-[#101010] hover:bg-[#16161A] transition-colors duration-200 p-6 sm:p-8 flex flex-col justify-between min-h-[210px] ${
                  isWide ? 'md:col-span-2' : 'col-span-1'
                }`}
              >
                <div className="flex items-center justify-between gap-4 text-[12px] font-mono-vf text-[#A7A7A9]">
                  <span>{item.index}</span>
                  <span>{item.categoryLabel}</span>
                </div>

                <div className="mt-10">
                  <h3 className="font-display-vf font-bold text-[26px] lg:text-[30px] leading-[1.04] text-[#FEFDF5]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[15px] lg:text-[16px] leading-[1.6] text-[#A7A7A9] max-w-[52ch]">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
