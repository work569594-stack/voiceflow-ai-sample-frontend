import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  BarChart3,
  FileText,
  Inbox,
  LayoutDashboard,
  Pause,
  Play,
  RotateCcw,
  Search,
} from 'lucide-react';
import {
  DASHBOARD_CALLS,
  ILLUSTRATIVE_VOLUME_DATA,
  type DashboardCallRecord,
} from '../data/siteData';
import { AudioWaveform } from './ui/AudioWaveform';
import { DashboardSphereVisual } from './ui/DashboardSphereVisual';
import { VF_EASE, VF_VIEWPORT } from '../lib/motion';

type DashTab = 'overview' | 'history' | 'summaries' | 'analytics';

const SEQUENCE_STAGES = [
  { label: 'Incoming call detected', detail: 'Harbour House main line · Late arrival inquiry' },
  { label: 'AI receptionist answering', detail: 'Natural voice greeting delivered in English' },
  { label: 'Audio waveform active', detail: 'Listening and checking approved hotel policies' },
  { label: 'Call status updated', detail: 'Marked resolved · Evening desk note created' },
  { label: 'Conversation summary saved', detail: 'Searchable transcript & follow-up ready' },
];

export function DashboardShowcase() {
  const prefersReducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<DashTab>('overview');
  const [stageIndex, setStageIndex] = useState(1);
  const [sequencePlaying, setSequencePlaying] = useState(!prefersReducedMotion);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [selectedCall, setSelectedCall] = useState<DashboardCallRecord>(DASHBOARD_CALLS[0]);
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  useEffect(() => {
    if (!sequencePlaying || prefersReducedMotion) return;
    const id = window.setInterval(() => {
      setStageIndex((prev) => (prev + 1) % SEQUENCE_STAGES.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, [sequencePlaying, prefersReducedMotion]);

  const filteredCalls = useMemo(() => {
    return DASHBOARD_CALLS.filter((call) => {
      const matchesCategory = categoryFilter === 'All' || call.category === categoryFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        call.caller.toLowerCase().includes(q) ||
        call.topic.toLowerCase().includes(q) ||
        call.summary.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [categoryFilter, searchQuery]);

  const maxVolume = Math.max(...ILLUSTRATIVE_VOLUME_DATA.map((d) => d.handled + d.handover));
  const stage = SEQUENCE_STAGES[stageIndex] ?? SEQUENCE_STAGES[0];

  const tabs: { id: DashTab; label: string; icon: typeof LayoutDashboard }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'history', label: 'Call history', icon: Inbox },
    { id: 'summaries', label: 'Summaries', icon: FileText },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  ];

  return (
    <section
      id="dashboard"
      className="relative bg-[#000000] text-[#FEFDF5] py-20 lg:py-28 overflow-hidden border-t border-[#222227]"
    >
      {/* Subtle cinematic ambient atmosphere inspired by blue-green spherical visual */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-dark opacity-35" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 vf-grain-overlay opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-[8%] w-[560px] h-[560px] rounded-full opacity-[0.12] animate-mesh-primary"
        style={{
          background: 'radial-gradient(circle, #00E3AA 0%, rgba(0,227,170,0) 68%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-120px] right-[4%] w-[600px] h-[600px] rounded-full opacity-[0.13] animate-mesh-secondary"
        style={{
          background: 'radial-gradient(circle, rgba(45,172,196,0.75) 0%, rgba(0,227,170,0.18) 42%, rgba(0,0,0,0) 72%)',
        }}
      />

      <div className="relative max-w-[1360px] mx-auto px-5 sm:px-8">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VF_VIEWPORT}
            transition={{ duration: 0.6, ease: VF_EASE }}
          >
            <p className="font-mono-vf text-[13px] text-[#00E3AA]">
              06. Dashboard showcase
            </p>
            <h2 className="mt-3 font-display-vf font-extrabold uppercase text-[#FEFDF5] text-[clamp(2.6rem,5.4vw,4.7rem)] leading-[0.93]">
              Every conversation, organised in one calm workspace.
            </h2>
          </motion.div>

          <p className="text-[13px] font-mono-vf text-[#A7A7A9] lg:text-right max-w-[40ch]">
            Illustrative workspace preview · Sample data only, not connected to a live backend.
          </p>
        </div>

        {/* Live sequence controller ribbon */}
        <div className="mb-5 px-5 py-3.5 bg-[#101010]/90 border border-[#25252B] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 min-w-0">
            <span className="font-mono-vf text-[12px] text-[#00E3AA] shrink-0">
              0{stageIndex + 1} / 05
            </span>
            <AnimatePresence mode="wait">
              <motion.span
                key={stage.label}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: VF_EASE }}
                className="text-[14px] text-[#FEFDF5]"
              >
                <span className="font-semibold">{stage.label}</span>
                <span className="text-[#A7A7A9]"> — {stage.detail}</span>
              </motion.span>
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSequencePlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium border border-[#3D3D46] text-[#FEFDF5] hover:border-[#00E3AA] transition-colors cursor-pointer"
            >
              {sequencePlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>Play</span>
                </>
              )}
            </button>
            <button
              type="button"
              aria-label="Replay call sequence"
              onClick={() => {
                setStageIndex(0);
                setSequencePlaying(true);
              }}
              className="inline-flex items-center justify-center w-8 h-8 border border-[#3D3D46] text-[#FEFDF5] hover:border-[#00E3AA] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Main layered dashboard environment */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VF_VIEWPORT}
          transition={{ duration: 0.7, ease: VF_EASE }}
          className="border border-[#2C3136] bg-[#0B0C0E] overflow-hidden vf-surface-cinematic"
        >
          {/* Workspace top chrome */}
          <div className="px-5 py-3.5 border-b border-[#25252B] bg-[#0B0B0D] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="font-display-vf font-bold text-[19px] uppercase tracking-[0.02em] text-[#FEFDF5]">
                VoiceFlow Workspace
              </span>
              <span className="text-[#3D3D46]" aria-hidden="true">/</span>
              <span className="text-[13px] text-[#A7A7A9]">Front Desk Console (Sample)</span>
            </div>

            <div className="flex items-center gap-5 text-[12px] font-mono-vf text-[#A7A7A9]">
              <span>Simulated preview</span>
              <span className="text-[#00E3AA]">Sample records: {DASHBOARD_CALLS.length}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[540px]">
            {/* Sidebar nav */}
            <aside className="lg:col-span-2 bg-[#0D0D10] border-b lg:border-b-0 lg:border-r border-[#25252B] p-3 flex lg:flex-col gap-1 overflow-x-auto">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2.5 px-3 py-2.5 text-[13px] font-medium rounded-[3px] transition-colors whitespace-nowrap shrink-0 cursor-pointer text-left ${
                      active
                        ? 'bg-[#222227] text-[#FEFDF5]'
                        : 'text-[#A7A7A9] hover:text-[#FEFDF5] hover:bg-[#17171B]'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${active ? 'text-[#00E3AA]' : 'text-[#A7A7A9]'}`} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}

              <div className="hidden lg:block mt-auto pt-6 px-3 border-t border-[#222227]">
                <p className="font-mono-vf text-[11px] text-[#A7A7A9]">Data notice</p>
                <p className="mt-1 text-[12px] text-[#A7A7A9]/80 leading-relaxed">
                  All names, notes, and charts shown here are illustrative mock entries.
                </p>
              </div>
            </aside>

            {/* Primary dashboard viewport */}
            <div className="lg:col-span-10 p-5 sm:p-7 bg-[#101010]">
              <AnimatePresence mode="wait">
                {activeTab === 'overview' && (
                  <motion.div
                    key="overview"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: VF_EASE }}
                    className="space-y-6"
                  >
                    {/* Active call strip + signature floating sphere visual */}
                    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
                      <div className="xl:col-span-5 flex flex-col">
                        <DashboardSphereVisual
                          active={stageIndex === 1 || stageIndex === 2}
                          caption="Ambient core · Uploaded sphere visual"
                        />
                      </div>

                      <div className="xl:col-span-7 flex flex-col gap-5">
                        <div className="border border-[#25252B] bg-[#121316] p-5 vf-panel-subtle">
                          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#25252B]">
                            <div>
                              <p className="font-mono-vf text-[12px] text-[#00E3AA]">
                                Active sequence · Sample call
                              </p>
                              <h3 className="mt-1 text-[17px] font-semibold text-[#FEFDF5]">
                                Hannah Patel — Late check-in & unloading bay
                              </h3>
                            </div>
                            <span className="font-mono-vf text-[12px] text-[#A7A7A9]">
                              09:42 · 0:46
                            </span>
                          </div>

                          <div className="py-5">
                            <AudioWaveform
                              mode={
                                stageIndex === 1 || stageIndex === 2
                                  ? 'speaking'
                                  : stageIndex === 0
                                    ? 'listening'
                                    : 'idle'
                              }
                              bars={46}
                              height={44}
                              tone="dark"
                            />
                          </div>

                          <div className="grid grid-cols-5 gap-1.5 pt-1">
                            {SEQUENCE_STAGES.map((s, idx) => (
                              <button
                                key={s.label}
                                type="button"
                                onClick={() => setStageIndex(idx)}
                                aria-label={`Inspect stage ${idx + 1}: ${s.label}`}
                                className="text-left group cursor-pointer"
                              >
                                <span
                                  className={`block h-[3px] w-full transition-colors ${
                                    idx <= stageIndex
                                      ? 'bg-[#00E3AA]'
                                      : 'bg-[#3D3D46] group-hover:bg-[#A7A7A9]'
                                  }`}
                                />
                                <span className="hidden sm:block mt-2 text-[11px] text-[#A7A7A9] truncate">
                                  {idx + 1}. {s.label.split(' ')[0]}
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Activity timeline */}
                        <div className="border border-[#25252B] bg-[#121316] p-5 vf-panel-subtle flex-1">
                          <p className="font-mono-vf text-[12px] text-[#A7A7A9] pb-3 border-b border-[#25252B]">
                            Recent notifications (sample)
                          </p>
                          <ul className="divide-y divide-[#25252B] mt-1">
                            {DASHBOARD_CALLS.slice(0, 4).map((call) => (
                              <li key={call.id}>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSelectedCall(call);
                                    setActiveTab('history');
                                  }}
                                  className="w-full py-2.5 flex items-baseline justify-between gap-3 text-left hover:text-[#00E3AA] transition-colors cursor-pointer"
                                >
                                  <div className="min-w-0">
                                    <p className="text-[14px] font-medium text-[#FEFDF5] truncate">
                                      {call.caller}
                                    </p>
                                    <p className="text-[12px] text-[#A7A7A9] truncate">
                                      {call.topic} · {call.outcome}
                                    </p>
                                  </div>
                                  <span className="font-mono-vf text-[11px] text-[#A7A7A9] shrink-0">
                                    {call.time}
                                  </span>
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Hourly illustrative chart + summary note */}
                    <div className="border border-[#25252B] bg-[#121316] p-5 vf-panel-subtle">
                      <div className="flex flex-wrap items-baseline justify-between gap-4 mb-5">
                        <div>
                          <p className="font-mono-vf text-[12px] text-[#A7A7A9]">
                            Sample daily call distribution
                          </p>
                          <p className="text-[15px] text-[#FEFDF5] mt-0.5">
                            Routine calls handled alongside human handovers
                          </p>
                        </div>
                        <div className="flex items-center gap-5 text-[12px] text-[#A7A7A9]">
                          <span className="inline-flex items-center gap-2">
                            <span className="w-2.5 h-2.5 bg-[#00E3AA]" aria-hidden="true" />
                            <span>Handled</span>
                          </span>
                          <span className="inline-flex items-center gap-2">
                            <span className="w-2.5 h-2.5 bg-[#AED3F9]" aria-hidden="true" />
                            <span>Handover</span>
                          </span>
                        </div>
                      </div>

                      <div className="relative h-[168px] flex items-end gap-2 sm:gap-3 pt-6">
                        {ILLUSTRATIVE_VOLUME_DATA.map((point, idx) => {
                          const total = point.handled + point.handover;
                          const totalPct = (total / maxVolume) * 100;
                          const handoverPct = (point.handover / total) * 100;
                          const isHovered = hoveredBar === idx;
                          return (
                            <div
                              key={point.hour}
                              onMouseEnter={() => setHoveredBar(idx)}
                              onMouseLeave={() => setHoveredBar(null)}
                              className="flex-1 h-full flex flex-col justify-end items-center relative group cursor-pointer"
                            >
                              {isHovered && (
                                <div className="absolute -top-6 left-1/2 -translate-x-1/2 px-2 py-1 bg-[#000000] border border-[#3D3D46] text-[11px] font-mono-vf text-[#FEFDF5] whitespace-nowrap z-10">
                                  {point.handled} handled · {point.handover} handover
                                </div>
                              )}
                              <div
                                className="w-full max-w-[44px] flex flex-col overflow-hidden transition-opacity"
                                style={{
                                  height: `${totalPct}%`,
                                  opacity: hoveredBar === null || isHovered ? 1 : 0.45,
                                }}
                              >
                                <div
                                  className="w-full bg-[#AED3F9]"
                                  style={{ height: `${handoverPct}%` }}
                                />
                                <div className="w-full bg-[#00E3AA] flex-1" />
                              </div>
                              <span className="mt-2 font-mono-vf text-[10px] sm:text-[11px] text-[#A7A7A9]">
                                {point.hour.slice(0, 2)}h
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'history' && (
                  <motion.div
                    key="history"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: VF_EASE }}
                    className="grid grid-cols-1 xl:grid-cols-12 gap-6"
                  >
                    <div className="xl:col-span-7 space-y-4">
                      {/* Search & category filter */}
                      <div className="flex flex-wrap items-center gap-3">
                        <div className="relative flex-1 min-w-[200px]">
                          <Search className="w-4 h-4 text-[#A7A7A9] absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Filter sample calls…"
                            aria-label="Filter sample calls"
                            className="w-full pl-9 pr-3 py-2 bg-[#000000] border border-[#3D3D46] text-[13px] text-[#FEFDF5] placeholder:text-[#A7A7A9] focus:border-[#00E3AA] outline-none"
                          />
                        </div>
                        <div className="inline-flex items-center border border-[#3D3D46] bg-[#000000] p-0.5">
                          {['All', 'Booking', 'Inquiry', 'FAQ', 'Handover'].map((cat) => (
                            <button
                              key={cat}
                              type="button"
                              onClick={() => setCategoryFilter(cat)}
                              className={`px-2.5 py-1.5 text-[12px] transition-colors cursor-pointer whitespace-nowrap ${
                                categoryFilter === cat
                                  ? 'bg-[#00E3AA] text-[#000000] font-semibold'
                                  : 'text-[#A7A7A9] hover:text-[#FEFDF5]'
                              }`}
                            >
                              {cat}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Data table */}
                      <div className="overflow-x-auto border border-[#25252B]">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="border-b border-[#25252B] bg-[#16161B] text-[11px] font-mono-vf text-[#A7A7A9]">
                              <th className="py-3 px-4 font-normal">Caller</th>
                              <th className="py-3 px-4 font-normal">Topic</th>
                              <th className="py-3 px-4 font-normal">Outcome</th>
                              <th className="py-3 px-4 font-normal text-right">Length</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#25252B]">
                            {filteredCalls.length > 0 ? (
                              filteredCalls.map((call) => {
                                const selected = selectedCall.id === call.id;
                                return (
                                  <tr
                                    key={call.id}
                                    onClick={() => setSelectedCall(call)}
                                    className={`cursor-pointer transition-colors ${
                                      selected ? 'bg-[#222227]' : 'hover:bg-[#16161B]'
                                    }`}
                                  >
                                    <td className="py-3.5 px-4 text-[13px] font-medium text-[#FEFDF5] whitespace-nowrap">
                                      {call.caller}
                                    </td>
                                    <td className="py-3.5 px-4 text-[13px] text-[#A7A7A9]">
                                      {call.topic}
                                    </td>
                                    <td className="py-3.5 px-4 text-[12px] font-mono-vf text-[#00E3AA] whitespace-nowrap">
                                      {call.outcome}
                                    </td>
                                    <td className="py-3.5 px-4 text-[12px] font-mono-vf text-[#A7A7A9] text-right whitespace-nowrap tabular-nums">
                                      {call.duration}
                                    </td>
                                  </tr>
                                );
                              })
                            ) : (
                              <tr>
                                <td colSpan={4} className="py-8 px-4 text-center text-[13px] text-[#A7A7A9]">
                                  No sample records match that filter.
                                </td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Selected call detail pane */}
                    <div className="xl:col-span-5 border border-[#25252B] bg-[#16161B] p-5 flex flex-col">
                      <p className="font-mono-vf text-[12px] text-[#00E3AA]">
                        {selectedCall.category} · {selectedCall.time}
                      </p>
                      <h3 className="mt-1.5 font-display-vf font-bold text-[28px] leading-tight text-[#FEFDF5]">
                        {selectedCall.caller}
                      </h3>
                      <p className="text-[14px] text-[#A7A7A9] mt-1">{selectedCall.topic}</p>

                      <div className="mt-5 pt-5 border-t border-[#25252B]">
                        <p className="font-mono-vf text-[11px] text-[#A7A7A9]">Summary</p>
                        <p className="mt-2 text-[14px] leading-relaxed text-[#FEFDF5]">
                          {selectedCall.summary}
                        </p>
                      </div>

                      <div className="mt-5 pt-5 border-t border-[#25252B] space-y-3">
                        <p className="font-mono-vf text-[11px] text-[#A7A7A9]">
                          Transcript excerpt
                        </p>
                        {selectedCall.transcriptSnippet.map((entry, idx) => (
                          <div key={idx} className="text-[13px] leading-relaxed">
                            <span className="font-mono-vf text-[11px] text-[#BEE595] block">
                              {entry.speaker}
                            </span>
                            <span className="text-[#A7A7A9]">{entry.line}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'summaries' && (
                  <motion.div
                    key="summaries"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: VF_EASE }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-4"
                  >
                    {DASHBOARD_CALLS.map((call) => (
                      <article
                        key={call.id}
                        className="border border-[#25252B] bg-[#16161B] p-5 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 text-[11px] font-mono-vf text-[#A7A7A9]">
                            <span>{call.category} · {call.time}</span>
                            <span className="text-[#00E3AA]">{call.outcome}</span>
                          </div>
                          <h3 className="mt-2.5 text-[18px] font-semibold text-[#FEFDF5]">
                            {call.caller} — {call.topic}
                          </h3>
                          <p className="mt-2 text-[14px] leading-relaxed text-[#A7A7A9]">
                            {call.summary}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedCall(call);
                            setActiveTab('history');
                          }}
                          className="mt-5 self-start text-[12px] font-medium text-[#FEFDF5] border-b border-[#3D3D46] hover:border-[#00E3AA] hover:text-[#00E3AA] transition-colors cursor-pointer"
                        >
                          Inspect transcript excerpt
                        </button>
                      </article>
                    ))}
                  </motion.div>
                )}

                {activeTab === 'analytics' && (
                  <motion.div
                    key="analytics"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: VF_EASE }}
                    className="space-y-6"
                  >
                    <div className="border border-[#25252B] bg-[#16161B] p-5">
                      <p className="font-mono-vf text-[12px] text-[#A7A7A9]">
                        Illustrative conversation pattern across a typical business day
                      </p>
                      <p className="mt-1 text-[16px] text-[#FEFDF5]">
                        Visualising peak enquiry windows helps teams plan staffing around real call volume.
                      </p>

                      <div className="mt-6 h-[220px] flex items-end gap-2 sm:gap-3">
                        {ILLUSTRATIVE_VOLUME_DATA.map((point) => {
                          const total = point.handled + point.handover;
                          const pct = (total / maxVolume) * 100;
                          return (
                            <div
                              key={point.hour}
                              className="flex-1 h-full flex flex-col justify-end items-center"
                            >
                              <span className="font-mono-vf text-[11px] text-[#A7A7A9] mb-1.5 tabular-nums">
                                {total}
                              </span>
                              <div
                                className="w-full max-w-[52px] bg-[#00E3AA]"
                                style={{ height: `${pct}%` }}
                              />
                              <span className="mt-2 font-mono-vf text-[11px] text-[#A7A7A9]">
                                {point.hour}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="border border-[#25252B] bg-[#16161B] p-5">
                        <p className="font-mono-vf text-[12px] text-[#A7A7A9]">Call topics logged</p>
                        <p className="mt-2 text-[15px] text-[#FEFDF5] leading-relaxed">
                          Booking notes, opening hours, directions, and account escalations grouped automatically.
                        </p>
                      </div>
                      <div className="border border-[#25252B] bg-[#16161B] p-5">
                        <p className="font-mono-vf text-[12px] text-[#A7A7A9]">After-hours capture</p>
                        <p className="mt-2 text-[15px] text-[#FEFDF5] leading-relaxed">
                          Review overnight enquiries cleanly when the front desk opens each morning.
                        </p>
                      </div>
                      <div className="border border-[#25252B] bg-[#16161B] p-5">
                        <p className="font-mono-vf text-[12px] text-[#A7A7A9]">Handover visibility</p>
                        <p className="mt-2 text-[15px] text-[#FEFDF5] leading-relaxed">
                          See which conversations required staff intervention so knowledge notes stay up to date.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
