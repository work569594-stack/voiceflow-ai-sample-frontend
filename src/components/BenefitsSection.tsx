import { motion } from 'framer-motion';
import { BENEFITS } from '../data/siteData';
import { VF_EASE, VF_VIEWPORT } from '../lib/motion';

export function BenefitsSection() {
  return (
    <section
      id="about"
      className="relative bg-[#000000] text-[#FEFDF5] py-20 lg:py-28 border-t border-[#222227]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start mb-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VF_VIEWPORT}
            transition={{ duration: 0.6, ease: VF_EASE }}
            className="lg:col-span-5"
          >
            <p className="font-mono-vf text-[13px] text-[#00E3AA]">
              08. Why teams adopt VoiceFlow AI
            </p>
            <h2 className="mt-3 font-display-vf font-extrabold uppercase text-[#FEFDF5] text-[clamp(2.6rem,5.4vw,4.7rem)] leading-[0.93]">
              Calmer phone lines. Better focus at the desk.
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VF_VIEWPORT}
            transition={{ duration: 0.6, delay: 0.08, ease: VF_EASE }}
            className="lg:col-span-6 lg:col-start-7 text-[18px] lg:text-[20px] leading-[1.6] text-[#A7A7A9]"
          >
            VoiceFlow AI is built to support reception staff—not replace genuine human
            hospitality. By handling routine enquiries consistently, your team gets more
            room for meaningful conversations.
          </motion.p>
        </div>

        {/* Hairline 5-row benefit band */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 border-t border-[#3D3D46]">
          {BENEFITS.map((benefit, idx) => (
            <motion.article
              key={benefit.index}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VF_VIEWPORT}
              transition={{ duration: 0.5, delay: idx * 0.05, ease: VF_EASE }}
              className="py-8 md:pr-7 lg:pr-6 border-b border-[#25252B] lg:border-b-0 flex flex-col justify-between"
            >
              <span className="font-mono-vf text-[12px] text-[#00E3AA]">
                {benefit.index}
              </span>
              <div className="mt-8">
                <h3 className="font-display-vf font-bold text-[26px] leading-[1.06] text-[#FEFDF5]">
                  {benefit.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#A7A7A9]">
                  {benefit.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
