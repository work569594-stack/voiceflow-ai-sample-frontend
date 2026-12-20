import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ARCHITECTURE_NODES } from '../data/siteData';
import { VF_EASE, VF_VIEWPORT } from '../lib/motion';

export function ProductIntro() {
  const [selectedId, setSelectedId] = useState<string>(ARCHITECTURE_NODES[2].id);
  const activeNode = ARCHITECTURE_NODES.find((n) => n.id === selectedId) ?? ARCHITECTURE_NODES[0];

  return (
    <section
      id="product"
      className="relative bg-[#FEFDF5] text-[#000000] py-20 lg:py-28 border-t border-[#E6E3D3]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        {/* Asymmetric editorial intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VF_VIEWPORT}
            transition={{ duration: 0.6, ease: VF_EASE }}
            className="lg:col-span-4"
          >
            <p className="font-mono-vf text-[13px] text-[#525258]">
              01. Introducing VoiceFlow AI
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-[#525258] max-w-[34ch]">
              Built for teams who want every caller met with clarity, patience, and
              accurate answers—without changing the personal feel of their front desk.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VF_VIEWPORT}
            transition={{ duration: 0.65, delay: 0.06, ease: VF_EASE }}
            className="lg:col-span-8"
          >
            <h2 className="font-display-vf font-extrabold uppercase text-[#000000] text-[clamp(2.5rem,5.2vw,4.6rem)] leading-[0.94] tracking-[-0.02em]">
              A virtual receptionist built around real customer conversations.
            </h2>
            <p className="mt-6 text-[18px] lg:text-[20px] leading-[1.6] text-[#222227] max-w-[60ch]">
              VoiceFlow AI sits on the front line of your incoming phone calls. It listens
              naturally, answers everyday questions using your approved business details,
              captures booking or follow-up requests, and passes complete context back to
              your staff whenever a person should step in.
            </p>
          </motion.div>
        </div>

        {/* Original Telnyx-inspired interactive call flow architecture diagram */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VF_VIEWPORT}
          transition={{ duration: 0.7, delay: 0.1, ease: VF_EASE }}
          className="mt-16 lg:mt-20 border border-[#E6E3D3] bg-[#F7F5E9]"
        >
          <div className="px-5 sm:px-8 py-4 border-b border-[#E6E3D3] flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-vf text-[12px] text-[#525258]">
              How information moves through VoiceFlow AI
            </span>
            <span className="font-mono-vf text-[12px] text-[#525258]">
              Select any stage to inspect
            </span>
          </div>

          {/* Interactive 6-node horizontal flow */}
          <div className="relative px-5 sm:px-8 py-8 lg:py-10 overflow-x-auto">
            {/* Animated connecting rail on desktop */}
            <svg
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute left-12 right-12 top-[76px] h-[2px] w-[calc(100%-6rem)]"
              preserveAspectRatio="none"
            >
              <line
                x1="0"
                y1="1"
                x2="100%"
                y2="1"
                stroke="#D4D0BE"
                strokeWidth="1.5"
              />
              <line
                x1="0"
                y1="1"
                x2="100%"
                y2="1"
                stroke="#00C493"
                strokeWidth="2"
                strokeDasharray="10 14"
                className="animate-flow-dash"
              />
            </svg>

            <div className="relative grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 lg:gap-4 min-w-[300px]">
              {ARCHITECTURE_NODES.map((node, i) => {
                const isActive = node.id === selectedId;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedId(node.id)}
                    aria-pressed={isActive}
                    className={`group text-left p-4 border transition-all duration-150 cursor-pointer flex flex-col justify-between min-h-[118px] ${
                      isActive
                        ? 'bg-[#000000] text-[#FEFDF5] border-[#000000]'
                        : 'bg-[#FEFDF5] text-[#000000] border-[#E6E3D3] hover:border-[#000000]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 w-full">
                      <span
                        className={`font-mono-vf text-[12px] ${
                          isActive ? 'text-[#00E3AA]' : 'text-[#525258]'
                        }`}
                      >
                        {node.step}
                      </span>
                      {i < ARCHITECTURE_NODES.length - 1 && (
                        <ArrowRight
                          className={`w-3.5 h-3.5 lg:hidden ${
                            isActive ? 'text-[#00E3AA]' : 'text-[#A7A7A9]'
                          }`}
                        />
                      )}
                    </div>
                    <div className="mt-4">
                      <p className="font-semibold text-[15px] leading-tight">
                        {node.label}
                      </p>
                      <p
                        className={`mt-1 text-[12px] leading-snug ${
                          isActive ? 'text-[#A7A7A9]' : 'text-[#525258]'
                        }`}
                      >
                        {node.shortDesc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Detail inspection drawer inside the diagram */}
          <div className="px-5 sm:px-8 py-6 border-t border-[#E6E3D3] bg-[#FEFDF5] min-h-[112px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: VF_EASE }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center"
              >
                <div className="lg:col-span-7">
                  <p className="font-mono-vf text-[12px] text-[#008C68]">
                    Stage {activeNode.step} · {activeNode.label}
                  </p>
                  <p className="mt-1.5 text-[16px] lg:text-[17px] leading-relaxed text-[#000000] max-w-[62ch]">
                    {activeNode.detail}
                  </p>
                </div>
                <div className="lg:col-span-5 lg:border-l lg:border-[#E6E3D3] lg:pl-7">
                  <p className="font-mono-vf text-[12px] text-[#525258]">
                    Illustrative signal
                  </p>
                  <p className="mt-1.5 font-mono-vf text-[13px] text-[#000000]">
                    {activeNode.examplePayload}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
