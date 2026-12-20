import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowRight, Mic } from 'lucide-react';
import { KINETIC_HERO_WORDS } from '../data/siteData';
import { KineticWord } from './ui/KineticWord';
import { AudioWaveform, type WaveformMode } from './ui/AudioWaveform';
import { VF_EASE } from '../lib/motion';

interface HeroProps {
  onOpenDemo: () => void;
}

const VOICE_STATES: { id: WaveformMode; label: string; caption: string }[] = [
  { id: 'speaking', label: 'Answering', caption: 'Responding with approved business hours & booking rules' },
  { id: 'listening', label: 'Listening', caption: 'Following natural caller speech without keypad prompts' },
  { id: 'idle', label: 'Standing by', caption: 'Ready to pick up on the first ring or after hours' },
];

export function Hero({ onOpenDemo }: HeroProps) {
  const [waveMode, setWaveMode] = useState<WaveformMode>('speaking');
  const [imageError, setImageError] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 64]);

  const activeState = VOICE_STATES.find((s) => s.id === waveMode) ?? VOICE_STATES[0];

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative bg-[#000000] text-[#FEFDF5] pt-[112px] pb-16 lg:pt-[136px] lg:pb-24 overflow-hidden"
    >
      {/* Subtle architectural hairline grid & delicate texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-dark opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 vf-grain-overlay opacity-55"
      />
      {/* Restrained mint & blue-green radial highlight with gentle scroll drift */}
      <motion.div
        aria-hidden="true"
        style={{
          y: glowY,
          background:
            'radial-gradient(circle, rgba(0,227,170,0.85) 0%, rgba(45,172,196,0.22) 42%, rgba(0,227,170,0) 70%)',
        }}
        className="pointer-events-none absolute -bottom-40 right-[-8%] w-[620px] h-[620px] rounded-full opacity-[0.1]"
      />

      <div className="relative max-w-[1360px] mx-auto px-5 sm:px-8">
        {/* Quiet editorial lead-in (zero pill enclosures) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: VF_EASE }}
          className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] font-mono-vf text-[#A7A7A9] mb-6 lg:mb-8"
        >
          <span className="text-[#00E3AA]">AI Virtual Receptionist</span>
          <span aria-hidden="true">·</span>
          <span>Incoming calls</span>
          <span aria-hidden="true">·</span>
          <span>Business knowledge</span>
          <span aria-hidden="true">·</span>
          <span>Call summaries</span>
        </motion.div>

        {/* Monumental kinetic typography headline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.05, ease: VF_EASE }}
              className="font-display-vf font-extrabold text-[#FEFDF5] uppercase tracking-[-0.025em] leading-[0.9] text-[clamp(3.35rem,8vw,6.5rem)]"
            >
              Your business deserves a smarter{' '}
              <span className="block text-[#00E3AA] mt-1">
                <KineticWord
                  words={KINETIC_HERO_WORDS}
                  intervalMs={2800}
                  accentUnderline
                />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: VF_EASE }}
              className="mt-7 lg:mt-9 max-w-[56ch] text-[18px] lg:text-[20px] leading-[1.58] text-[#A7A7A9]"
            >
              VoiceFlow AI answers incoming customer calls naturally, shares accurate
              business information, coordinates next steps, and leaves your team a
              clear summary of every conversation.
            </motion.p>

            {/* Primary CTA + restrained secondary link */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22, ease: VF_EASE }}
              className="mt-9 flex flex-wrap items-center gap-6"
            >
              <button
                type="button"
                onClick={onOpenDemo}
                className="group inline-flex items-center gap-3 px-7 py-4 bg-[#00E3AA] text-[#000000] text-[15px] font-semibold rounded-[4px] hover:bg-[#FEFDF5] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Book a Demo</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </button>

              <a
                href="#features"
                className="group inline-flex items-center gap-2 py-2 text-[15px] font-medium text-[#FEFDF5] border-b border-[#3D3D46] hover:border-[#00E3AA] hover:text-[#00E3AA] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Explore Features</span>
                <ArrowDownRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </motion.div>
          </div>

          {/* Right editorial composition: Studio photograph + interactive acoustic strip */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.16, ease: VF_EASE }}
            className="lg:col-span-5 flex flex-col border border-[#2C3136] bg-[#0B0C0E] vf-surface-cinematic"
          >
            <div className="relative aspect-[16/10] lg:aspect-[4/3] overflow-hidden bg-[#000000] flex items-center justify-center p-4 sm:p-6">
              {/* Restrained ambient glow behind the uploaded orb */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute w-[72%] h-[72%] rounded-full blur-[44px] opacity-30"
                style={{
                  background:
                    'radial-gradient(circle, rgba(0,227,170,0.45) 0%, rgba(0,168,255,0.28) 48%, rgba(0,0,0,0) 75%)',
                }}
              />
              {!imageError ? (
                <img
                  src="/assets/aistudio/Neon_Particle_Orb_Animation_Grid_e20f9d37.gif"
                  alt="Animated blue-green dotted three-dimensional spherical wave orb"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="relative z-10 w-full h-full object-contain mix-blend-screen"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-[#000000] text-[#A7A7A9]">
                  <Mic className="w-8 h-8 text-[#00E3AA]" />
                  <span className="text-[13px] font-mono-vf">VoiceFlow AI Acoustic Preview</span>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0C0E] via-transparent to-transparent"
              />
            </div>

            {/* Interactive voice-state visualizer */}
            <div className="p-5 sm:p-6 border-t border-[#25252B]">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <span className="text-[12px] font-mono-vf text-[#A7A7A9]">
                  Preview · Voice response state
                </span>
                <div
                  role="tablist"
                  aria-label="Voice response preview state"
                  className="inline-flex items-center border border-[#3D3D46] rounded-[4px] p-0.5 bg-[#000000]"
                >
                  {VOICE_STATES.map((state) => {
                    const active = state.id === waveMode;
                    return (
                      <button
                        key={state.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setWaveMode(state.id)}
                        className={`px-2.5 py-1 text-[12px] font-medium rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-[#00E3AA] text-[#000000]'
                            : 'text-[#A7A7A9] hover:text-[#FEFDF5]'
                        }`}
                      >
                        {state.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <AudioWaveform
                mode={waveMode}
                bars={40}
                height={44}
                tone="dark"
                className="mb-3"
              />

              <p className="text-[13px] text-[#A7A7A9] leading-relaxed">
                {activeState.caption}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom calm hairline strip anchoring the hero section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.35, ease: VF_EASE }}
          className="mt-14 pt-6 border-t border-[#25252B] grid grid-cols-1 sm:grid-cols-3 gap-6 text-[14px]"
        >
          <div>
            <p className="font-semibold text-[#FEFDF5]">Every incoming call</p>
            <p className="text-[#A7A7A9] mt-0.5">Greeted naturally without voicemail delays or phone-tree mazes.</p>
          </div>
          <div>
            <p className="font-semibold text-[#FEFDF5]">Your approved information</p>
            <p className="text-[#A7A7A9] mt-0.5">Answers stay aligned with your services, hours, and policies.</p>
          </div>
          <div>
            <p className="font-semibold text-[#FEFDF5]">Human team in control</p>
            <p className="text-[#A7A7A9] mt-0.5">Clear call summaries and direct handover whenever personal judgment matters.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
