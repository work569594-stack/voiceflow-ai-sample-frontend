import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { INDUSTRIES } from '../data/siteData';
import { VF_EASE, VF_VIEWPORT } from '../lib/motion';

export function IndustriesSection() {
  const [selectedId, setSelectedId] = useState(INDUSTRIES[0].id);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const active = INDUSTRIES.find((i) => i.id === selectedId) ?? INDUSTRIES[0];
  const photoIndustries = INDUSTRIES.slice(0, 3);

  return (
    <section
      id="industries"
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
              07. Industries and use cases
            </p>
            <h2 className="mt-3 font-display-vf font-extrabold uppercase text-[#000000] text-[clamp(2.6rem,5.4vw,4.7rem)] leading-[0.93]">
              Shaped for organisations built on human service.
            </h2>
          </motion.div>

          <p className="text-[16px] leading-relaxed text-[#525258] max-w-[38ch]">
            Select a sector below to see how a virtual receptionist fits alongside existing
            front-desk teams.
          </p>
        </div>

        {/* 3 editorial photography anchor tiles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          {photoIndustries.map((item) => {
            const isSelected = item.id === selectedId;
            const hasErr = imgErrors[item.id];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                aria-pressed={isSelected}
                className="group text-left flex flex-col cursor-pointer"
              >
                <div
                  className={`relative aspect-[4/3] w-full overflow-hidden border transition-colors ${
                    isSelected ? 'border-[#000000]' : 'border-[#E6E3D3] group-hover:border-[#000000]'
                  }`}
                >
                  {item.image && !hasErr ? (
                    <img
                      src={item.image}
                      alt={`${item.title} reception interior`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setImgErrors((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full bg-[#101010] text-[#FEFDF5] flex items-center justify-center p-6">
                      <span className="font-display-vf text-[28px] uppercase">{item.title}</span>
                    </div>
                  )}
                </div>

                <div className="pt-4 flex items-baseline justify-between gap-4 border-b pb-3 border-[#E6E3D3]">
                  <div>
                    <p
                      className={`font-display-vf font-bold text-[26px] leading-tight transition-colors ${
                        isSelected ? 'text-[#008C68]' : 'text-[#000000] group-hover:text-[#008C68]'
                      }`}
                    >
                      {item.title}
                    </p>
                    <p className="text-[13px] text-[#525258] mt-0.5">{item.subtitle}</p>
                  </div>
                  <ArrowUpRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isSelected
                        ? 'text-[#008C68] translate-x-0.5 -translate-y-0.5'
                        : 'text-[#525258]'
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive sector index + detailed use-case panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start border-t border-[#E6E3D3] pt-10">
          <div className="lg:col-span-5 divide-y divide-[#E6E3D3] border-b border-[#E6E3D3]">
            {INDUSTRIES.map((item, idx) => {
              const isSelected = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  aria-pressed={isSelected}
                  className={`w-full py-4 flex items-baseline justify-between gap-4 text-left transition-colors cursor-pointer ${
                    isSelected ? 'text-[#000000]' : 'text-[#525258] hover:text-[#000000]'
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className={`font-mono-vf text-[12px] ${
                        isSelected ? 'text-[#008C68]' : 'text-[#A7A7A9]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span className="font-display-vf font-bold text-[24px] leading-tight">
                      {item.title}
                    </span>
                  </div>
                  <span className="text-[12px] font-mono-vf shrink-0 hidden sm:inline">
                    {isSelected ? 'Viewing' : 'View'}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 bg-[#101010] text-[#FEFDF5] p-7 sm:p-10 min-h-[290px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: VF_EASE }}
              >
                <p className="font-mono-vf text-[12px] text-[#00E3AA]">
                  {active.subtitle}
                </p>
                <h3 className="mt-2 font-display-vf font-extrabold uppercase text-[40px] sm:text-[48px] leading-[0.94] text-[#FEFDF5]">
                  {active.title}
                </h3>
                <p className="mt-4 text-[17px] leading-[1.62] text-[#A7A7A9] max-w-[56ch]">
                  {active.description}
                </p>

                <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 pt-6 border-t border-[#25252B] text-[14px] text-[#FEFDF5]">
                  {active.workflows.map((wf) => (
                    <li key={wf} className="leading-snug flex items-baseline gap-2.5">
                      <span className="text-[#00E3AA] font-mono-vf text-[12px]">—</span>
                      <span>{wf}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
