import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bot,
  CheckCircle2,
  Cloud,
  Cpu,
  Fan,
  Info,
  Laptop,
  Lightbulb,
  Minus,
  Plus,
  RefreshCw,
  Send,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Thermometer,
  Users,
} from 'lucide-react';
import { TECH_TOPICS, type TechTopicContent } from '../data/siteContent';

type TechTab = 'cloud' | 'iot' | 'ai';

const TABS: { id: TechTab; label: string; icon: typeof Cloud }[] = [
  { id: 'cloud', label: 'A. Cloud Computing', icon: Cloud },
  { id: 'iot', label: 'B. Internet of Things', icon: Cpu },
  { id: 'ai', label: 'C. Artificial Intelligence', icon: Bot },
];

export function TechInLifeSection() {
  const [activeTab, setActiveTab] = useState<TechTab>('cloud');
  const topic = TECH_TOPICS[activeTab];

  return (
    <section id="tech-in-life" className="border-b border-white/[0.08] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] text-[#C4F82A] uppercase">
              SECTION 06 // ASSIGNMENT CORE
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              TECHNOLOGY IN OUR EVERYDAY LIFE
            </h2>
          </div>
          <p className="max-w-lg text-sm leading-relaxed text-slate-400">
            Explore how Cloud Computing, the Internet of Things (IoT), and Artificial Intelligence
            (AI) shape student routines through interactive front-end demonstrations.
          </p>
        </div>

        {/* Interactive Tab Selector */}
        <div
          className="mb-10 grid gap-3 sm:grid-cols-3"
          role="tablist"
          aria-label="Everyday Technology Topics"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`flex cursor-pointer items-center gap-3 rounded-xl border px-5 py-4 text-left transition-all ${
                  isActive
                    ? 'border-[#C4F82A] bg-[#C4F82A]/10 text-white'
                    : 'border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/25 hover:text-white'
                }`}
              >
                <Icon
                  className={`h-5 w-5 shrink-0 ${isActive ? 'text-[#C4F82A]' : 'text-[#38BDF8]'}`}
                />
                <span className="font-display text-sm font-bold sm:text-base">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Topic Panel */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="grid gap-8 lg:grid-cols-12"
        >
          {/* Left: Educational Breakdown */}
          <div className="space-y-6 lg:col-span-6">
            <TopicDetailsCard topic={topic} />
          </div>

          {/* Right: Interactive Experience */}
          <div className="lg:col-span-6">
            {activeTab === 'cloud' && <CloudInteractiveDemo />}
            {activeTab === 'iot' && <IoTSmartHomeDemo />}
            {activeTab === 'ai' && <AIStudyAssistantDemo />}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function TopicDetailsCard({ topic }: { topic: TechTopicContent }) {
  return (
    <div className="glass-panel rounded-2xl p-6 sm:p-8">
      <span className="font-mono text-[11px] tracking-[0.18em] text-[#38BDF8] uppercase">
        {topic.badge}
      </span>
      <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
        {topic.title}
      </h3>
      <p className="mt-2 text-sm text-slate-400">{topic.subtitle}</p>

      <div className="mt-6 space-y-5">
        <div className="rounded-xl border border-white/10 bg-[#050507] p-4">
          <h4 className="font-mono text-[11px] tracking-wider text-[#C4F82A] uppercase">
            Simple Explanation
          </h4>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-200">{topic.simpleExplanation}</p>
        </div>

        <div className="rounded-xl border border-[#2563EB]/30 bg-[#2563EB]/10 p-4">
          <h4 className="font-mono text-[11px] tracking-wider text-[#38BDF8] uppercase">
            Real-World Student Scenario
          </h4>
          <p className="mt-1.5 text-sm leading-relaxed text-white">“{topic.realWorldScenario}”</p>
        </div>

        <div>
          <h4 className="mb-2 font-mono text-[11px] tracking-wider text-slate-400 uppercase">
            Everyday Examples
          </h4>
          <ul className="space-y-1.5 text-sm text-slate-300">
            {topic.everydayExamples.map((ex) => (
              <li key={ex} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                <span>{ex}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
            <h4 className="mb-2 font-mono text-[11px] tracking-wider text-[#C4F82A] uppercase">
              Benefits
            </h4>
            <ul className="space-y-1.5 text-xs leading-relaxed text-slate-300">
              {topic.benefits.map((b) => (
                <li key={b}>• {b}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
            <h4 className="mb-2 font-mono text-[11px] tracking-wider text-amber-400 uppercase">
              Possible Challenges
            </h4>
            <ul className="space-y-1.5 text-xs leading-relaxed text-slate-300">
              {topic.challenges.map((c) => (
                <li key={c}>• {c}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
          <h4 className="mb-2 font-mono text-[11px] tracking-wider text-[#38BDF8] uppercase">
            How Students Use It
          </h4>
          <ul className="space-y-1.5 text-xs leading-relaxed text-slate-300">
            {topic.howStudentsUseIt.map((u) => (
              <li key={u}>→ {u}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * A. CLOUD COMPUTING INTERACTIVE VISUALIZER
 * ============================================================================ */
function CloudInteractiveDemo() {
  const [step, setStep] = useState<'laptop' | 'cloud' | 'phone' | 'collab'>('laptop');
  const [slideCount, setSlideCount] = useState(4);

  const steps = [
    {
      id: 'laptop' as const,
      title: '1. Create on Laptop',
      detail: 'Drafting "IDENTITY 6.0 Presentation.slides" at your desk.',
      icon: Laptop,
    },
    {
      id: 'cloud' as const,
      title: '2. Save to Cloud Drive',
      detail: 'Encrypted backup synced to remote cloud servers automatically.',
      icon: Cloud,
    },
    {
      id: 'phone' as const,
      title: '3. Edit on Phone',
      detail: 'Opened the exact same file on mobile while commuting.',
      icon: Smartphone,
    },
    {
      id: 'collab' as const,
      title: '4. Team Collaboration',
      detail: 'All 6 group members review and comment in real time.',
      icon: Users,
    },
  ];

  const activeInfo = steps.find((s) => s.id === step)!;

  return (
    <div className="glass-panel flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8">
      <div>
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs tracking-wider text-[#C4F82A] uppercase">
            INTERACTIVE CLOUD SYNC SIMULATOR
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2.5 py-1 font-mono text-[10px] text-[#38BDF8]">
            <RefreshCw className="h-3 w-3 animate-spin" style={{ animationDuration: '4s' }} />
            SYNCED
          </span>
        </div>

        <p className="mt-2 text-xs text-slate-400">
          Click each stage below to trace how a student file moves seamlessly between devices via
          the cloud.
        </p>

        {/* Visual Node Diagram */}
        <div className="mt-6 rounded-xl border border-white/10 bg-[#050507] p-5">
          <div className="flex items-center justify-between gap-2">
            {steps.map((item, idx) => {
              const Icon = item.icon;
              const active = step === item.id;
              return (
                <div key={item.id} className="flex flex-1 items-center">
                  <button
                    type="button"
                    onClick={() => setStep(item.id)}
                    className={`flex w-full cursor-pointer flex-col items-center rounded-xl border p-3 transition-all ${
                      active
                        ? 'border-[#C4F82A] bg-[#C4F82A]/10 text-white'
                        : 'border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/25'
                    }`}
                  >
                    <Icon className={`h-5 w-5 ${active ? 'text-[#C4F82A]' : 'text-[#38BDF8]'}`} />
                    <span className="mt-2 font-mono text-[10px] uppercase">
                      {item.id}
                    </span>
                  </button>
                  {idx < steps.length - 1 && (
                    <div className="mx-1 hidden h-px flex-1 bg-gradient-to-r from-[#38BDF8]/60 to-[#C4F82A]/60 sm:block" />
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-5 rounded-xl border border-white/[0.08] bg-[#0B0C10] p-4">
            <div className="font-display text-base font-bold text-white">{activeInfo.title}</div>
            <p className="mt-1 text-xs text-slate-300">{activeInfo.detail}</p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-3">
              <span className="font-mono text-[11px] text-slate-400">
                Slides in Cloud: <strong className="text-white">{slideCount}</strong>
              </span>
              <button
                type="button"
                onClick={() => setSlideCount((c) => c + 1)}
                className="cursor-pointer rounded-lg border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-3 py-1.5 font-mono text-[11px] text-[#38BDF8] transition-colors hover:bg-[#38BDF8] hover:text-[#050507]"
              >
                + Add Slide & Sync
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.02] p-3.5 text-xs text-slate-400">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
        <span>
          Simulated cloud workflow demonstrating cross-device file access without requiring external
          account sign-in.
        </span>
      </div>
    </div>
  );
}

/* ============================================================================
 * B. IOT SMART HOME SIMULATOR
 * ============================================================================ */
function IoTSmartHomeDemo() {
  const [lightOn, setLightOn] = useState(true);
  const [brightness, setBrightness] = useState(75);
  const [fanOn, setFanOn] = useState(true);
  const [fanSpeed, setFanSpeed] = useState<'Low' | 'Med' | 'High'>('Med');
  const [temp, setTemp] = useState(22);
  const [cameraArmed, setCameraArmed] = useState(true);
  const [motionDetected, setMotionDetected] = useState(false);

  const fanDuration = fanSpeed === 'High' ? '0.6s' : fanSpeed === 'Med' ? '1.3s' : '2.4s';

  return (
    <div className="glass-panel flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs tracking-wider text-[#C4F82A] uppercase">
            INTERACTIVE SMART-HOME SIMULATOR
          </span>
          <span className="rounded-full border border-amber-400/40 bg-amber-400/10 px-2.5 py-0.5 font-mono text-[10px] text-amber-300">
            FRONT-END SIMULATION
          </span>
        </div>

        {/* Visual Room Status Bar */}
        <div
          className="mt-4 rounded-xl border border-white/10 p-4 transition-colors duration-300"
          style={{
            backgroundColor: lightOn
              ? `rgba(196, 248, 42, ${0.03 + (brightness / 100) * 0.12})`
              : '#050507',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
            <span className="text-slate-300">
              ROOM STATUS:{' '}
              <strong className="text-white">
                {lightOn ? `Lit (${brightness}%)` : 'Lights Off'}
              </strong>
            </span>
            <span className="text-[#38BDF8]">{temp}°C Target</span>
          </div>
        </div>

        {/* 4 Working Device Controls */}
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {/* Smart Light */}
          <div className="rounded-xl border border-white/10 bg-[#050507] p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Lightbulb
                  className={`h-4 w-4 ${lightOn ? 'text-[#C4F82A]' : 'text-slate-500'}`}
                />
                <span className="font-display text-sm font-semibold text-white">Smart Light</span>
              </div>
              <button
                type="button"
                onClick={() => setLightOn((v) => !v)}
                className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[10px] uppercase ${
                  lightOn
                    ? 'bg-[#C4F82A] font-semibold text-[#050507]'
                    : 'border border-white/15 text-slate-400'
                }`}
              >
                {lightOn ? 'ON' : 'OFF'}
              </button>
            </div>
            <label className="mt-3 block font-mono text-[10px] text-slate-400">
              Brightness: {brightness}%
              <input
                type="range"
                min={10}
                max={100}
                value={brightness}
                disabled={!lightOn}
                onChange={(e) => setBrightness(Number(e.target.value))}
                className="mt-1.5 w-full accent-[#C4F82A]"
              />
            </label>
          </div>

          {/* Smart Fan */}
          <div className="rounded-xl border border-white/10 bg-[#050507] p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Fan
                  className={`h-4 w-4 ${
                    fanOn ? 'animate-spin text-[#38BDF8]' : 'text-slate-500'
                  }`}
                  style={fanOn ? { animationDuration: fanDuration } : undefined}
                />
                <span className="font-display text-sm font-semibold text-white">Smart Fan</span>
              </div>
              <button
                type="button"
                onClick={() => setFanOn((v) => !v)}
                className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[10px] uppercase ${
                  fanOn
                    ? 'bg-[#38BDF8] font-semibold text-[#050507]'
                    : 'border border-white/15 text-slate-400'
                }`}
              >
                {fanOn ? 'ON' : 'OFF'}
              </button>
            </div>
            <div className="mt-3 flex gap-1.5">
              {(['Low', 'Med', 'High'] as const).map((spd) => (
                <button
                  key={spd}
                  type="button"
                  disabled={!fanOn}
                  onClick={() => setFanSpeed(spd)}
                  className={`flex-1 cursor-pointer rounded-md py-1 font-mono text-[10px] uppercase ${
                    fanOn && fanSpeed === spd
                      ? 'bg-white/15 text-white'
                      : 'border border-white/10 text-slate-500'
                  }`}
                >
                  {spd}
                </button>
              ))}
            </div>
          </div>

          {/* Temperature Control */}
          <div className="rounded-xl border border-white/10 bg-[#050507] p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Thermometer className="h-4 w-4 text-[#C4F82A]" />
                <span className="font-display text-sm font-semibold text-white">Climate</span>
              </div>
              <span className="font-mono text-sm font-bold text-white">{temp}°C</span>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setTemp((t) => Math.max(16, t - 1))}
                className="flex flex-1 cursor-pointer items-center justify-center rounded-lg border border-white/15 py-1.5 text-slate-300 hover:border-white/30"
                aria-label="Decrease temperature"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setTemp((t) => Math.min(30, t + 1))}
                className="flex flex-1 cursor-pointer items-center justify-center rounded-lg border border-white/15 py-1.5 text-slate-300 hover:border-white/30"
                aria-label="Increase temperature"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Security Camera */}
          <div className="rounded-xl border border-white/10 bg-[#050507] p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {motionDetected ? (
                  <ShieldAlert className="h-4 w-4 text-rose-400" />
                ) : (
                  <ShieldCheck
                    className={`h-4 w-4 ${cameraArmed ? 'text-[#C4F82A]' : 'text-slate-500'}`}
                  />
                )}
                <span className="font-display text-sm font-semibold text-white">Security Cam</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCameraArmed((v) => !v);
                  setMotionDetected(false);
                }}
                className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[10px] uppercase ${
                  cameraArmed
                    ? 'bg-[#C4F82A] font-semibold text-[#050507]'
                    : 'border border-white/15 text-slate-400'
                }`}
              >
                {cameraArmed ? 'ARMED' : 'IDLE'}
              </button>
            </div>
            <button
              type="button"
              disabled={!cameraArmed}
              onClick={() => setMotionDetected((m) => !m)}
              className="mt-3 w-full cursor-pointer rounded-lg border border-white/10 bg-white/[0.03] py-1.5 font-mono text-[10px] text-slate-300 uppercase hover:border-[#38BDF8] disabled:opacity-40"
            >
              {motionDetected ? 'Clear Motion Alert' : 'Simulate Motion Alert'}
            </button>
          </div>
        </div>
      </div>

      {/* Mandatory clear disclaimer */}
      <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-amber-400/25 bg-amber-400/5 p-3.5 text-xs text-amber-200/90">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
        <span>
          <strong>Simulation Notice:</strong> This smart-home panel is a front-end simulation for
          educational demonstration and does not connect to or control real physical hardware.
        </span>
      </div>
    </div>
  );
}

/* ============================================================================
 * C. SIMULATED AI STUDY ASSISTANT
 * ============================================================================ */
const AI_PRESETS: { label: string; prompt: string; reply: string }[] = [
  {
    label: 'Summarize Cloud vs IoT',
    prompt: 'How do Cloud Computing and IoT work together in daily student life?',
    reply:
      'Think of IoT as the "senses" (smartwatch, sensors) and the Cloud as the "memory & brain" online. Your smartwatch collects step and heart-rate data (IoT), then syncs it to Cloud servers so you can view your weekly health trends on your phone or laptop.',
  },
  {
    label: 'Organize Study Notes',
    prompt: 'How can AI help me organize messy lecture notes for an exam?',
    reply:
      '1) Paste raw bullet points and ask for a 3-part outline (Key Concepts, Real-World Examples, Definitions). 2) Generate 5 self-test flashcards. 3) Verify every fact against your textbook before memorizing.',
  },
  {
    label: 'Brainstorm Project Ideas',
    prompt: 'Suggest a beginner-friendly student project combining AI and everyday productivity.',
    reply:
      'Idea: A "Smart Study Planner" concept that groups assignments by deadline urgency, estimates reading time, and suggests 25-minute focus blocks—helping students manage workload without burnout.',
  },
];

function AIStudyAssistantDemo() {
  const [customInput, setCustomInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; text: string }[]>([
    {
      role: 'assistant',
      text: 'Hello! I am a simulated student study assistant. Select a topic pill below or type a question to see how AI supports learning and productivity.',
    },
  ]);

  const handlePreset = (preset: (typeof AI_PRESETS)[number]) => {
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: preset.prompt },
      { role: 'assistant', text: preset.reply },
    ]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customInput.trim();
    if (!trimmed) return;

    const lower = trimmed.toLowerCase();
    let response =
      'Great question! In a full AI study workflow, an assistant would break this topic into simple steps, provide an everyday analogy, and suggest practice questions. Remember to always double-check AI outputs with your course notes.';

    if (lower.includes('cloud')) {
      response = AI_PRESETS[0].reply;
    } else if (lower.includes('note') || lower.includes('study')) {
      response = AI_PRESETS[1].reply;
    } else if (lower.includes('iot') || lower.includes('smart')) {
      response =
        'IoT connects everyday objects—like lights, watches, and thermostats—to the internet so they can share sensor data and automate helpful routines.';
    }

    setMessages((prev) => [
      ...prev,
      { role: 'user', text: trimmed },
      { role: 'assistant', text: response },
    ]);
    setCustomInput('');
  };

  return (
    <div className="glass-panel flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs tracking-wider text-[#C4F82A] uppercase">
            SIMULATED AI STUDY ASSISTANT
          </span>
          <span className="rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#38BDF8]">
            LOCAL DEMO (NO API)
          </span>
        </div>

        {/* Preset prompts */}
        <div className="mt-4 flex flex-wrap gap-2">
          {AI_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => handlePreset(preset)}
              className="cursor-pointer rounded-full border border-white/15 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] text-slate-200 transition-colors hover:border-[#C4F82A] hover:text-[#C4F82A]"
            >
              + {preset.label}
            </button>
          ))}
        </div>

        {/* Conversation feed */}
        <div className="mt-4 h-64 space-y-3 overflow-y-auto rounded-xl border border-white/10 bg-[#050507] p-4">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`rounded-xl px-3.5 py-2.5 text-xs leading-relaxed ${
                msg.role === 'user'
                  ? 'ml-8 border border-[#2563EB]/40 bg-[#2563EB]/15 text-white'
                  : 'mr-6 border border-white/10 bg-white/[0.03] text-slate-300'
              }`}
            >
              <span className="mb-1 block font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                {msg.role === 'user' ? 'Student' : 'Simulated Assistant'}
              </span>
              {msg.text}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="mt-3 flex gap-2">
          <input
            type="text"
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
            placeholder="Ask a study question (simulated)..."
            className="flex-1 rounded-xl border border-white/15 bg-[#050507] px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:border-[#38BDF8] focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#C4F82A] px-4 py-2.5 font-mono text-xs font-semibold text-[#050507] transition-colors hover:bg-white"
            aria-label="Send simulated prompt"
          >
            <Send className="h-3.5 w-3.5" />
          </button>
        </form>
      </div>

      {/* Mandatory clear disclaimer */}
      <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.02] p-3.5 text-xs text-slate-400">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
        <span>
          <strong>Simulation Notice:</strong> This assistant is a local front-end simulation with
          pre-authored educational responses—it is not connected to an external live AI API.
        </span>
      </div>
    </div>
  );
}
