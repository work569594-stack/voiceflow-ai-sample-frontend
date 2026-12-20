import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { KineticWord } from './ui/KineticWord';
import { VF_EASE, VF_VIEWPORT } from '../lib/motion';

interface FinalCTAProps {
  onOpenDemo: () => void;
}

export function FinalCTA({ onOpenDemo }: FinalCTAProps) {
  return (
    <section
      id="contact"
      className="relative bg-[#000000] text-[#FEFDF5] py-24 lg:py-36 border-t border-[#25252B] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 vf-grain-overlay opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[-160px] mx-auto w-[780px] h-[400px] rounded-full opacity-[0.14]"
        style={{
          background:
            'radial-gradient(ellipse, rgba(0,227,170,0.9) 0%, rgba(45,172,196,0.28) 44%, rgba(0,227,170,0) 70%)',
        }}
      />

      <div className="relative max-w-[1360px] mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VF_VIEWPORT}
          transition={{ duration: 0.65, ease: VF_EASE }}
          className="max-w-[980px]"
        >
          <p className="font-mono-vf text-[13px] text-[#00E3AA]">
            Ready when your phone rings
          </p>

          <h2 className="mt-5 font-display-vf font-extrabold uppercase text-[#FEFDF5] text-[clamp(3.1rem,7.8vw,6.4rem)] leading-[0.9] tracking-[-0.025em]">
            Make every call feel{' '}
            <span className="text-[#00E3AA]">
              <KineticWord
                words={['answered.', 'clear.', 'calm.', 'human.']}
                intervalMs={2600}
              />
            </span>
          </h2>

          <p className="mt-7 text-[18px] lg:text-[21px] leading-[1.6] text-[#A7A7A9] max-w-[54ch]">
            Walk through VoiceFlow AI with your own business scenarios—hours, FAQs,
            booking enquiries, and handover preferences.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={onOpenDemo}
              className="group inline-flex items-center gap-3 px-8 py-4 bg-[#00E3AA] text-[#000000] text-[15px] font-semibold rounded-[4px] hover:bg-[#FEFDF5] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Book a Demo</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </button>

            <a
              href="#conversation-demo"
              className="text-[15px] font-medium text-[#FEFDF5] border-b border-[#3D3D46] hover:border-[#00E3AA] hover:text-[#00E3AA] transition-colors py-1"
            >
              Replay conversation demo
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
