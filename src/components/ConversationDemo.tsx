import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { DEMO_SCENARIOS } from '../data/siteData';
import { AudioWaveform, type WaveformMode } from './ui/AudioWaveform';
import { VF_EASE, VF_VIEWPORT } from '../lib/motion';

export function ConversationDemo() {
  const [scenarioId, setScenarioId] = useState(DEMO_SCENARIOS[0].id);
  const [visibleTurns, setVisibleTurns] = useState(3);
  const [isPlaying, setIsPlaying] = useState(false);
  const transcriptRef = useRef<HTMLDivElement>(null);

  const scenario =
    DEMO_SCENARIOS.find((s) => s.id === scenarioId) ?? DEMO_SCENARIOS[0];
  const isComplete = visibleTurns >= scenario.turns.length;
  const activeTurn = scenario.turns[Math.max(visibleTurns - 1, 0)];

  // Reset visible turns smoothly when scenario changes
  const handleSelectScenario = (id: string) => {
    setScenarioId(id);
    setVisibleTurns(2);
    setIsPlaying(false);
  };

  // Auto-advance simulated turns while playing
  useEffect(() => {
    if (!isPlaying) return;
    if (visibleTurns >= scenario.turns.length) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setVisibleTurns((prev) => Math.min(prev + 1, scenario.turns.length));
    }, 2100);
    return () => window.clearTimeout(timer);
  }, [isPlaying, visibleTurns, scenario.turns.length]);

  // Keep latest turn gently in view inside the transcript container only
  useEffect(() => {
    const el = transcriptRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [visibleTurns, scenarioId]);

  const handleTogglePlay = () => {
    if (isComplete) {
      setVisibleTurns(1);
      setIsPlaying(true);
    } else {
      setIsPlaying((prev) => !prev);
    }
  };

  const handleRestart = () => {
    setVisibleTurns(1);
    setIsPlaying(true);
  };

  const waveMode: WaveformMode = isPlaying
    ? activeTurn?.speaker === 'ai'
      ? 'speaking'
      : 'listening'
    : 'paused';

  const callStatusLabel = isComplete
    ? 'Call completed · Summary ready'
    : isPlaying
      ? activeTurn?.speaker === 'ai'
        ? 'VoiceFlow AI speaking'
        : 'Caller speaking'
      : 'Playback paused';

  return (
    <section
      id="conversation-demo"
      className="relative bg-[#FEFDF5] text-[#000000] py-20 lg:py-28 border-t border-[#E6E3D3]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VF_VIEWPORT}
            transition={{ duration: 0.6, ease: VF_EASE }}
          >
            <p className="font-mono-vf text-[13px] text-[#525258]">
              05. Interactive conversation demonstration
            </p>
            <h2 className="mt-3 font-display-vf font-extrabold uppercase text-[#000000] text-[clamp(2.6rem,5.4vw,4.7rem)] leading-[0.93]">
              Hear how a calm call unfolds.
            </h2>
          </motion.div>

          <p className="text-[14px] font-mono-vf text-[#525258] lg:text-right max-w-[40ch]">
            Product demonstration · Simulated conversation, not a live telephone connection.
          </p>
        </div>

        {/* Scenario switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E6E3D3]">
          <div
            role="tablist"
            aria-label="Choose conversation scenario"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F1EEE0] border border-[#E6E3D3] rounded-[4px]"
          >
            {DEMO_SCENARIOS.map((item) => {
              const active = item.id === scenario.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectScenario(item.id)}
                  className={`px-4 py-2 text-[13px] font-semibold rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#000000] text-[#FEFDF5]'
                      : 'text-[#525258] hover:text-[#000000]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Playback controls */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleTogglePlay}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#00E3AA] text-[#000000] text-[13px] font-semibold rounded-[4px] hover:bg-[#000000] hover:text-[#FEFDF5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>Pause demo</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>{isComplete ? 'Replay demo' : 'Play demo'}</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleRestart}
              aria-label="Restart simulated call"
              className="inline-flex items-center justify-center w-10 h-10 border border-[#D4D0BE] text-[#000000] hover:border-[#000000] rounded-[4px] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Main interactive demonstration stage */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 border border-[#E6E3D3] bg-[#FFFFFF]">
          {/* Left: Simulated call transcript + synchronized waveform */}
          <div className="lg:col-span-7 flex flex-col bg-[#FEFDF5] lg:border-r lg:border-[#E6E3D3]">
            {/* Call status bar */}
            <div className="px-5 sm:px-7 py-4 bg-[#101010] text-[#FEFDF5] flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-[14px] font-semibold">{scenario.industry}</p>
                <p className="text-[12px] font-mono-vf text-[#A7A7A9]">
                  {scenario.callerLabel} · {scenario.topic}
                </p>
              </div>
              <span className="text-[12px] font-mono-vf text-[#00E3AA]">
                {callStatusLabel}
              </span>
            </div>

            {/* Audio waveform strip */}
            <div className="px-5 sm:px-7 py-4 bg-[#000000] border-b border-[#25252B] flex items-center gap-5">
              <div className="flex-1">
                <AudioWaveform
                  mode={waveMode}
                  bars={44}
                  height={34}
                  tone="dark"
                  accentColor={
                    waveMode === 'listening'
                      ? '#AED3F9'
                      : waveMode === 'speaking'
                        ? '#00E3AA'
                        : '#525258'
                  }
                />
              </div>
              <span className="font-mono-vf text-[12px] text-[#A7A7A9] shrink-0">
                {activeTurn?.time ?? '0:00'}
              </span>
            </div>

            {/* Turn-by-turn conversation thread */}
            <div
              ref={transcriptRef}
              className="px-5 sm:px-7 py-6 space-y-5 h-[420px] overflow-y-auto bg-[#FEFDF5]"
            >
              <AnimatePresence initial={false}>
                {scenario.turns.slice(0, visibleTurns).map((turn, idx) => {
                  const isAI = turn.speaker === 'ai';
                  return (
                    <motion.div
                      key={`${scenario.id}-${idx}`}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35, ease: VF_EASE }}
                      className={`flex flex-col ${isAI ? 'items-start' : 'items-end'}`}
                    >
                      <div className="flex items-center gap-2 mb-1.5 text-[11px] font-mono-vf text-[#525258]">
                        <span className={isAI ? 'text-[#008C68] font-medium' : 'text-[#000000] font-medium'}>
                          {isAI ? 'VoiceFlow AI' : 'Caller'}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{turn.time}</span>
                        {turn.note && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{turn.note}</span>
                          </>
                        )}
                      </div>
                      <div
                        className={`max-w-[88%] px-4 py-3 text-[15px] leading-[1.58] border ${
                          isAI
                            ? 'bg-[#101010] text-[#FEFDF5] border-[#101010]'
                            : 'bg-[#F7F5E9] text-[#000000] border-[#E6E3D3]'
                        }`}
                      >
                        {turn.text}
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>

              {!isComplete && !isPlaying && (
                <button
                  type="button"
                  onClick={() =>
                    setVisibleTurns((prev) =>
                      Math.min(prev + 1, scenario.turns.length)
                    )
                  }
                  className="text-[13px] font-medium text-[#000000] border-b border-[#000000] hover:text-[#008C68] hover:border-[#008C68] transition-colors cursor-pointer"
                >
                  Show next line ({visibleTurns}/{scenario.turns.length})
                </button>
              )}
            </div>

            {/* Bottom progress indicator */}
            <div className="px-5 sm:px-7 py-3.5 border-t border-[#E6E3D3] bg-[#F7F5E9] flex items-center justify-between gap-4">
              <div className="flex items-center gap-1.5 flex-1">
                {scenario.turns.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Jump to message ${idx + 1}`}
                    onClick={() => {
                      setIsPlaying(false);
                      setVisibleTurns(idx + 1);
                    }}
                    className="flex-1 h-2 py-0.5 cursor-pointer"
                  >
                    <span
                      className={`block h-[3px] w-full transition-colors ${
                        idx < visibleTurns ? 'bg-[#000000]' : 'bg-[#D4D0BE]'
                      }`}
                    />
                  </button>
                ))}
              </div>
              <span className="font-mono-vf text-[12px] text-[#525258] shrink-0">
                {visibleTurns} / {scenario.turns.length} turns
              </span>
            </div>
          </div>

          {/* Right: Structured call summary generated from the exchange */}
          <div className="lg:col-span-5 p-6 sm:p-8 bg-[#F7F5E9] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 pb-5 border-b border-[#E6E3D3]">
                <p className="font-mono-vf text-[12px] text-[#525258]">
                  Extracted call summary
                </p>
                <span className="font-mono-vf text-[12px] text-[#000000]">
                  {isComplete ? 'Ready for team' : 'Updating live'}
                </span>
              </div>

              <div className="mt-6 space-y-6">
                <div>
                  <p className="text-[12px] font-mono-vf text-[#525258]">Caller intent</p>
                  <p className="mt-1 font-display-vf font-bold text-[28px] leading-tight text-[#000000]">
                    {scenario.summary.intent}
                  </p>
                </div>

                <div>
                  <p className="text-[12px] font-mono-vf text-[#525258]">Captured details</p>
                  <dl className="mt-2 divide-y divide-[#E6E3D3] border-t border-b border-[#E6E3D3]">
                    {scenario.summary.captured.map((row, idx) => {
                      const revealed = visibleTurns >= idx + 2 || isComplete;
                      return (
                        <div
                          key={row.label}
                          className="py-3 flex items-baseline justify-between gap-4 text-[14px]"
                        >
                          <dt className="text-[#525258]">{row.label}</dt>
                          <dd
                            className={`text-right font-medium transition-opacity duration-300 ${
                              revealed ? 'text-[#000000] opacity-100' : 'text-[#A7A7A9] opacity-60'
                            }`}
                          >
                            {revealed ? row.value : 'Pending turn…'}
                          </dd>
                        </div>
                      );
                    })}
                  </dl>
                </div>

                <div>
                  <p className="text-[12px] font-mono-vf text-[#525258]">Outcome</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-[#000000]">
                    {isComplete ? scenario.summary.outcome : 'In progress — follow playback or jump ahead.'}
                  </p>
                </div>

                <div>
                  <p className="text-[12px] font-mono-vf text-[#525258]">Recommended next step</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-[#222227]">
                    {isComplete
                      ? scenario.summary.nextStep
                      : 'Complete the simulated call to review the final handover instruction.'}
                  </p>
                </div>
              </div>
            </div>

            {!isComplete && (
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setVisibleTurns(scenario.turns.length);
                }}
                className="mt-8 w-full py-3 px-4 border border-[#000000] text-[#000000] text-[13px] font-semibold hover:bg-[#000000] hover:text-[#FEFDF5] transition-colors cursor-pointer"
              >
                Jump to completed summary
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
