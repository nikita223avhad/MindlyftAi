import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  BrainCircuit,
  Building2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Cpu,
  Eye,
  GraduationCap,
  Handshake,
  Layers,
  Lightbulb,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Workflow,
} from 'lucide-react';
import { HeroNeuralCanvas } from '../components/HeroNeuralCanvas';
import {
  CascadeWaveItem,
  ClipCurtain,
  DirectionalGlide,
  PerspectiveFlipCard,
  VerticalAIArchitectureStack,
} from '../components/EurekaAnimations';
import {
  KineticHeadline,
  Reveal,
  SectionHeading,
  SmartImage,
  SpotlightCard,
} from '../components/MotionPrimitives';
import {
  FUTURE_CAPABILITIES,
  IMAGES,
  PARTNER_SLOTS,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  TESTIMONIALS_PLACEHOLDERS,
} from '../data/mindlyftData';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onOpenCollab: (topic?: string) => void;
}

const CAPABILITY_ICONS = [BrainCircuit, Workflow, Bot, Cpu, Layers];

export function HomePage({ onNavigate, onOpenCollab }: HomePageProps) {
  const prefersReduced = useReducedMotion();
  const missionRef = useRef<HTMLUListElement | null>(null);
  const missionInView = useInView(missionRef, { once: true, amount: 0.05 });
  const { scrollY } = useScroll();
  const heroTextY = useTransform(scrollY, [0, 620], [0, prefersReduced ? 0 : 68]);
  const heroOpacity = useTransform(scrollY, [0, 520], [1, prefersReduced ? 1 : 0.25]);
  const aboutImgY = useTransform(
    scrollY,
    [900, 1800],
    [prefersReduced ? 0 : 28, prefersReduced ? 0 : -28]
  );

  const [activeCapability, setActiveCapability] = useState<string>(FUTURE_CAPABILITIES[0].id);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [testimonialIndex, setTestimonialIndex] = useState<number>(0);
  const [carouselPaused, setCarouselPaused] = useState<boolean>(false);

  useEffect(() => {
    if (prefersReduced || carouselPaused) return;
    const timer = window.setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS_PLACEHOLDERS.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [prefersReduced, carouselPaused]);

  const filteredPortfolio =
    selectedCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === selectedCategory);

  const activeCapIndex = Math.max(
    0,
    FUTURE_CAPABILITIES.findIndex((c) => c.id === activeCapability)
  );
  const activeCapData = FUTURE_CAPABILITIES[activeCapIndex];

  return (
    <div className="bg-white text-[#0B0F26]">
      {/* SECTION 1: HERO SECTION – FUTURE OF AI */}
      <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#050510] text-white pt-24 pb-16">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(50% 55% at 72% 48%, rgba(95, 55, 215, 0.3) 0%, rgba(68, 127, 231, 0.14) 46%, rgba(5, 5, 16, 0) 78%), radial-gradient(40% 40% at 15% 20%, rgba(95, 55, 215, 0.12) 0%, rgba(5, 5, 16, 0) 72%)',
          }}
        />
        <HeroNeuralCanvas variant="hero" className="absolute inset-0 w-full h-full z-0" />

        <motion.div
          style={{ y: heroTextY, opacity: heroOpacity }}
          className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full flex-1 flex flex-col justify-center"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center py-8">
            {/* Hero Left Copy & CTAs */}
            <div className="lg:col-span-6 lg:pr-4 relative z-10 text-left">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#5F37D7]/14 border border-[#5F37D7]/35 mb-6"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#8D6BFF] drop-shadow-[0_0_8px_rgba(95,55,215,0.9)]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C8B9FF]">
                  AI PLATFORM FOR THE FUTURE
                </span>
              </motion.div>

              <KineticHeadline
                text="Intelligence That Inspires."
                highlightText="Innovation That Transforms."
                darkSurface
                stackHighlight
                immediate
                className="font-display font-extrabold text-[32px] sm:text-[40px] lg:text-[44px] xl:text-[46px] leading-[1.06] tracking-[-0.03em] text-white max-w-[600px] mb-5 [text-wrap:normal]"
              />

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="text-[14px] font-normal text-[#A1A1B2] leading-[1.6] max-w-[450px] mb-7"
              >
                At MindLyft AI, we turn ambitious ideas into intelligent solutions through Artificial
                Intelligence, Robotics, Automation, and Advanced Technology.
              </motion.p>

              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col sm:flex-row sm:items-center gap-3.5"
              >
                <button
                  type="button"
                  onClick={() => onNavigate('/portfolio')}
                  className="btn-shimmer inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#5F37D7] to-[#447FE7] shadow-[0_0_26px_-4px_rgba(95,55,215,0.75)] hover:scale-[1.03] hover:brightness-110 active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Explore Our Innovation
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onOpenCollab('General Collaboration')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-transparent border border-white/20 hover:border-white/50 hover:bg-white/[0.04] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Let&apos;s Collaborate
                </button>
              </motion.div>
            </div>

            {/* Hero Right: Unobstructed Showcase Window for the 3D Neural Brain & Pedestal */}
            <div
              aria-hidden="true"
              className="lg:col-span-6 min-h-[340px] sm:min-h-[400px] lg:min-h-[480px] pointer-events-none"
            />
          </div>
        </motion.div>
      </section>

      {/* SECTION 2: TAGLINE (Before Collaboration & Partners) */}
      <section
        id="brand-statement"
        className="relative py-12 sm:py-16 bg-white border-b border-[#0B0F26]/8 overflow-hidden"
      >
        {/* Subtle luminous brand aura */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(60% 70% at 50% 50%, rgba(95, 55, 215, 0.06) 0%, rgba(68, 127, 231, 0.04) 48%, rgba(255, 255, 255, 0) 80%)',
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 text-center">
          <div>
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-[1.5px] w-8 bg-gradient-to-r from-transparent to-[#5F37D7]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#5F37D7]">
                MindLyft AI Vision
              </span>
              <span className="h-[1.5px] w-8 bg-gradient-to-l from-transparent to-[#447FE7]" />
            </div>

            <KineticHeadline
              as="h2"
              text="Beyond Automation."
              highlightText="Into Intelligence."
              darkSurface={false}
              immediate
              className="font-display font-extrabold text-3xl sm:text-5xl lg:text-[56px] leading-[1.08] tracking-[-0.025em] text-[#0B0F26] max-w-4xl mx-auto"
            />

            <motion.div
              animate={prefersReduced ? undefined : { scaleX: [0.55, 1, 0.55] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-32 h-[3px] bg-gradient-to-r from-[#5F37D7] via-[#447FE7] to-[#5F37D7] mx-auto rounded-full my-5 origin-center"
            />

            <p className="text-base sm:text-lg text-[#525B7A] max-w-2xl mx-auto leading-relaxed">
              Where human creativity meets intelligent engineering to build adaptive systems that
              shape tomorrow.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: COLLABORATIONS AND PARTNERS */}
      <section className="py-16 bg-[#F7F8FC] border-b border-[#0B0F26]/8 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 mb-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <SectionHeading
              kicker="Collaborations & Partners"
              title="Building the Future"
              highlight="Together"
            />
            <p className="text-sm sm:text-base text-[#525B7A] max-w-xl">
              Strong partnerships and meaningful collaborations help us turn innovative ideas into
              real-world impact.
            </p>
          </div>
        </div>

        <div className="relative w-full overflow-hidden">
          <div className="flex w-max animate-marquee gap-6 px-4">
            {[...PARTNER_SLOTS, ...PARTNER_SLOTS].map((slot, idx) => {
              const Icon =
                idx % 4 === 0
                  ? Handshake
                  : idx % 4 === 1
                    ? Cpu
                    : idx % 4 === 2
                      ? GraduationCap
                      : Building2;
              return (
                <div
                  key={`${slot.category}-${idx}`}
                  className="group w-72 shrink-0 rounded-2xl bg-white border border-[#0B0F26]/10 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#5F37D7]/45 hover:shadow-xl grayscale hover:grayscale-0"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#5F37D7] to-[#447FE7] text-white flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-medium text-[#525B7A]">{slot.category}</span>
                  </div>
                  <div className="font-display font-bold text-base text-[#0B0F26]">
                    {slot.name}
                  </div>
                  <p className="text-xs text-[#525B7A] mt-1">{slot.note}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: ABOUT MINDLYFT AI */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <DirectionalGlide from="left" className="lg:col-span-6 flex flex-col justify-center">
              <SectionHeading
                kicker="About MindLyft AI"
                title="Who We"
                highlight="Are"
                className="mb-6"
              />
              <p className="text-base sm:text-lg text-[#525B7A] leading-relaxed mb-4">
                MindLyft AI is a purpose-driven technology company that builds AI-powered
                solutions to elevate business intelligence, automate complex workflows, and
                humanise digital experiences.
              </p>
              <p className="text-base sm:text-lg text-[#525B7A] leading-relaxed mb-8">
                We combine Artificial Intelligence, Machine Learning, intelligent automation, and
                thoughtful engineering to help organisations unlock value, accelerate
                decision-making, and drive innovation.
              </p>
              <div className="flex flex-wrap gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('/portfolio')}
                  className="btn-shimmer inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#5F37D7] to-[#447FE7] hover:brightness-105 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Discover Our Journey
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/services')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-[#0B0F26] border border-[#0B0F26]/15 hover:border-[#5F37D7] hover:text-[#5F37D7] transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Explore Our Capabilities
                </button>
              </div>
            </DirectionalGlide>

            <motion.div style={{ y: aboutImgY }} className="lg:col-span-6">
              <ClipCurtain direction="diagonal" delay={0.1} className="h-full">
                <div className="h-full min-h-[340px] rounded-2xl overflow-hidden border border-[#0B0F26]/10 shadow-xl bg-[#0B0F26] group relative">
                  <SmartImage
                    src={IMAGES.aboutCore}
                    alt="MindLyft AI neural intelligence core architecture"
                    fallbackTitle="MindLyft AI Core Architecture"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </ClipCurtain>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 5: OUR VISION AND MISSION */}
      <section className="py-24 bg-[#F7F8FC] border-y border-[#0B0F26]/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeading
            kicker="Purpose & Direction"
            title="Our Vision and"
            highlight="Mission"
            className="max-w-2xl mb-12"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <PerspectiveFlipCard tiltDirection="left">
              <SpotlightCard className="group h-full rounded-2xl bg-white border border-[#0B0F26]/10 p-8 sm:p-10 transition-shadow duration-300 hover:border-[#5F37D7]/45 hover:shadow-xl">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#5F37D7] to-[#447FE7] text-white flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <Eye className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-[#0B0F26] mb-4">Our Vision</h3>
                  <p className="text-lg text-[#525B7A] leading-relaxed">
                    &ldquo;To transform how businesses think, act, and grow by making intelligent
                    technology accessible, practical, and empowering.&rdquo;
                  </p>
                </div>
              </SpotlightCard>
            </PerspectiveFlipCard>

            <PerspectiveFlipCard tiltDirection="right" delay={0.1}>
              <SpotlightCard className="group h-full rounded-2xl bg-white border border-[#0B0F26]/10 p-8 sm:p-10 transition-shadow duration-300 hover:border-[#447FE7]/45 hover:shadow-xl">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#447FE7] to-[#5F37D7] text-white flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                    <Target className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-[#0B0F26] mb-4">Our Mission</h3>
                  <ul ref={missionRef} className="space-y-3 text-base text-[#525B7A]">
                    {[
                      'Simplify complex business challenges with intelligent automation.',
                      'Build secure, scalable, and user-centric AI solutions.',
                      'Deliver products that drive measurable outcomes.',
                      'Enable organisations to thrive in the age of smart technology.',
                    ].map((point, idx) => (
                      <motion.li
                        key={point}
                        initial={prefersReduced ? false : { opacity: 0, x: -14 }}
                        animate={
                          prefersReduced || missionInView
                            ? { opacity: 1, x: 0 }
                            : { opacity: 0, x: -14 }
                        }
                        transition={{ duration: 0.45, delay: 0.15 + idx * 0.08 }}
                        className="flex items-start gap-3"
                      >
                        <span
                          className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${
                            idx % 2 === 0 ? 'bg-[#5F37D7]' : 'bg-[#447FE7]'
                          }`}
                        />
                        <span>{point}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </SpotlightCard>
            </PerspectiveFlipCard>
          </div>
        </div>
      </section>

      {/* SECTION 6: HOW MINDLYFT AI SEES THE FUTURE */}
      <section className="py-24 bg-[#080B1A] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeading
            kicker="How MindLyft AI Sees the Future"
            title="Beyond Technology."
            highlight="Into Possibilities."
            dark
            className="max-w-2xl mb-12"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-10">
            <div className="lg:col-span-5 flex items-center justify-center">
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center">
                <svg viewBox="0 0 320 320" className="w-full h-full">
                  <circle
                    cx="160"
                    cy="160"
                    r="128"
                    fill="none"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="1"
                    strokeDasharray="6 6"
                    className="animate-orbit-slow origin-center"
                  />
                  <circle
                    cx="160"
                    cy="160"
                    r="92"
                    fill="none"
                    stroke="rgba(68,127,231,0.3)"
                    strokeWidth="1.5"
                  />

                  {FUTURE_CAPABILITIES.map((cap, idx) => {
                    const angle = (idx / 5) * Math.PI * 2 - Math.PI / 2;
                    const nx = 160 + Math.cos(angle) * 124;
                    const ny = 160 + Math.sin(angle) * 124;
                    const isActive = cap.id === activeCapability;
                    return (
                      <g key={cap.id}>
                        <line
                          x1="160"
                          y1="160"
                          x2={nx}
                          y2={ny}
                          stroke={isActive ? '#447FE7' : 'rgba(255,255,255,0.14)'}
                          strokeWidth={isActive ? '2.5' : '1'}
                        />
                        {isActive && !prefersReduced && (
                          <circle r="3.5" fill="#FFFFFF">
                            <animateMotion
                              dur="1.6s"
                              repeatCount="indefinite"
                              path={`M160,160 L${nx},${ny}`}
                            />
                          </circle>
                        )}
                      </g>
                    );
                  })}
                </svg>

                <div className="absolute w-24 h-24 rounded-full bg-gradient-to-br from-[#5F37D7] to-[#447FE7] flex flex-col items-center justify-center text-center shadow-2xl shadow-[#5F37D7]/50 border border-white/25">
                  <span className="font-display font-extrabold text-xs tracking-wide text-white">
                    MindLyft
                  </span>
                  <span className="font-mono-tabular text-[10px] text-white/80">
                    {activeCapData.number}
                  </span>
                </div>

                {FUTURE_CAPABILITIES.map((cap, idx) => {
                  const Icon = CAPABILITY_ICONS[idx];
                  const angle = (idx / 5) * Math.PI * 2 - Math.PI / 2;
                  const xPct = 50 + Math.cos(angle) * 38.7;
                  const yPct = 50 + Math.sin(angle) * 38.7;
                  const isActive = cap.id === activeCapability;

                  return (
                    <button
                      key={cap.id}
                      type="button"
                      aria-label={cap.title}
                      onMouseEnter={() => setActiveCapability(cap.id)}
                      onFocus={() => setActiveCapability(cap.id)}
                      onClick={() => setActiveCapability(cap.id)}
                      style={{ left: `${xPct}%`, top: `${yPct}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-2xl flex items-center justify-center border transition-all duration-300 cursor-pointer ${
                        isActive
                          ? 'bg-gradient-to-br from-[#5F37D7] to-[#447FE7] border-white text-white scale-115 shadow-lg shadow-[#447FE7]/40'
                          : 'bg-[#101633] border-white/20 text-white/75 hover:text-white hover:border-[#447FE7]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCapData.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-2xl border border-white/15 bg-gradient-to-br from-[#5F37D7]/22 via-[#447FE7]/14 to-white/5 p-8 sm:p-10"
                >
                  <div className="font-mono-tabular text-xs font-semibold text-[#447FE7] mb-2">
                    Capability {activeCapData.number} of 05
                  </div>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mb-3">
                    {activeCapData.title}
                  </h3>
                  <p className="text-base sm:text-lg text-white/85 leading-relaxed mb-4">
                    {activeCapData.summary}
                  </p>
                  <p className="text-sm text-white/70 leading-relaxed">{activeCapData.detail}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {FUTURE_CAPABILITIES.map((cap, index) => {
              const Icon = CAPABILITY_ICONS[index];
              const isActive = activeCapability === cap.id;
              return (
                <button
                  key={cap.id}
                  type="button"
                  onMouseEnter={() => setActiveCapability(cap.id)}
                  onFocus={() => setActiveCapability(cap.id)}
                  onClick={() => setActiveCapability(cap.id)}
                  className={`relative group text-left rounded-2xl p-6 border transition-all duration-300 flex flex-col justify-between cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-br from-[#5F37D7] to-[#447FE7] border-white/30 -translate-y-1.5 shadow-2xl shadow-[#5F37D7]/35'
                      : 'bg-white/5 border-white/10 hover:bg-white/10'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <motion.div
                        animate={
                          isActive && !prefersReduced
                            ? { rotate: [0, -8, 8, 0], scale: 1.08 }
                            : { rotate: 0, scale: 1 }
                        }
                        transition={{ duration: 0.45 }}
                        className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          isActive ? 'bg-white text-[#5F37D7]' : 'bg-white/10 text-white'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </motion.div>
                      <span className="font-mono-tabular text-xs font-semibold text-white/65">
                        {cap.number}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-base text-white mb-2">
                      {cap.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-white/80">{cap.summary}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 7: OUR PORTFOLIO */}
      <section id="portfolio-section" className="py-24 bg-white border-b border-[#0B0F26]/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <SectionHeading
              kicker="Our Portfolio"
              title="Innovation in"
              highlight="Action"
              description="Discover how MindLyft AI transforms ideas into intelligent solutions, technology products, and practical applications."
              className="max-w-2xl"
            />
            <button
              type="button"
              onClick={() => onNavigate('/portfolio')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#5F37D7] hover:text-[#447FE7] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Open Full Portfolio Page
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Portfolio categories">
            {PORTFOLIO_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-white'
                      : 'bg-white text-[#525B7A] border border-[#0B0F26]/10 hover:text-[#0B0F26]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="portfolioFilterBg"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#5F37D7] to-[#447FE7] z-0"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            <AnimatePresence mode="popLayout">
              {filteredPortfolio.map((item) => (
                <motion.article
                  key={item.id}
                  layout
                  initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  className="group rounded-2xl bg-white border border-[#0B0F26]/10 overflow-hidden flex flex-col justify-between transition-shadow duration-300 hover:shadow-xl"
                >
                  <div>
                    <div className="h-56 overflow-hidden bg-[#0B0F26]">
                      <SmartImage
                        src={item.image}
                        alt={item.title}
                        fallbackTitle={item.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6">
                      <div className="text-xs text-[#525B7A] mb-2">
                        <span className="font-semibold text-[#5F37D7]">{item.category}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{item.isPlaceholder ? 'Editable Placeholder' : 'Verified Platform'}</span>
                      </div>
                      <h3 className="font-display font-bold text-lg text-[#0B0F26] mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#525B7A] leading-relaxed">{item.description}</p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2">
                    <button
                      type="button"
                      onClick={() => onNavigate(`/departments/${item.departmentSlug}`)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B0F26] hover:text-[#5F37D7] transition-colors cursor-pointer"
                    >
                      View Project
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* SECTION 8: WHY CHOOSE MINDLYFT AI + INTERACTIVE VERTICAL ARCHITECTURE */}
      <section className="py-24 bg-[#F7F8FC] border-b border-[#0B0F26]/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
          <div>
            <SectionHeading
              kicker="Why Choose MindLyft AI"
              title="What Makes MindLyft AI"
              highlight="Different?"
              className="max-w-2xl mb-12"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: ShieldCheck,
                  title: 'Technology Leadership',
                  desc: 'Full-spectrum capabilities uniting applied AI, software architecture, robotics, and UAV systems under one roof.',
                },
                {
                  icon: Lightbulb,
                  title: 'Innovation-Driven Approach',
                  desc: 'Dedicated R&D and rapid prototyping labs verify ambitious ideas early before committing enterprise resources.',
                },
                {
                  icon: Compass,
                  title: 'Business-First Thinking',
                  desc: 'Every model, product, and automation workflow is engineered for operational clarity and measurable business value.',
                },
                {
                  icon: Users,
                  title: 'Collaborative Development',
                  desc: 'Transparent co-creation alongside your domain teams from architecture discovery through long-term deployment.',
                },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <CascadeWaveItem key={item.title} index={idx}>
                    <SpotlightCard className="group h-full rounded-2xl bg-white border border-[#0B0F26]/10 p-7 transition-shadow duration-300 hover:border-[#5F37D7]/45 hover:shadow-lg">
                      <div>
                        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#5F37D7]/12 to-[#447FE7]/15 text-[#5F37D7] flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:from-[#5F37D7] group-hover:to-[#447FE7] group-hover:text-white">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="font-display font-bold text-lg text-[#0B0F26] mb-2">
                          {item.title}
                        </h3>
                        <p className="text-sm text-[#525B7A] leading-relaxed">{item.desc}</p>
                      </div>
                    </SpotlightCard>
                  </CascadeWaveItem>
                );
              })}
            </div>
          </div>

          <VerticalAIArchitectureStack onExplore={() => onNavigate('/services')} />
        </div>
      </section>

      {/* SECTION 9: CLIENT TESTIMONIALS */}
      <section
        className="py-24 bg-white"
        onMouseEnter={() => setCarouselPaused(true)}
        onMouseLeave={() => setCarouselPaused(false)}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <SectionHeading
              kicker="Client Testimonials"
              title="Real Experiences."
              highlight="Real Impact."
            />

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() =>
                  setTestimonialIndex(
                    (prev) =>
                      (prev - 1 + TESTIMONIALS_PLACEHOLDERS.length) %
                      TESTIMONIALS_PLACEHOLDERS.length
                  )
                }
                className="w-10 h-10 rounded-xl border border-[#0B0F26]/15 flex items-center justify-center text-[#0B0F26] hover:border-[#5F37D7] hover:text-[#5F37D7] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() =>
                  setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS_PLACEHOLDERS.length)
                }
                className="w-10 h-10 rounded-xl border border-[#0B0F26]/15 flex items-center justify-center text-[#0B0F26] hover:border-[#5F37D7] hover:text-[#5F37D7] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div style={{ perspective: 1200 }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={TESTIMONIALS_PLACEHOLDERS[testimonialIndex].id}
                initial={prefersReduced ? false : { opacity: 0, x: 36, scale: 0.97, rotateY: 4 }}
                animate={{ opacity: 1, x: 0, scale: 1, rotateY: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, x: -36, scale: 0.97, rotateY: -4 }}
                transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl bg-[#F7F8FC] border border-[#0B0F26]/10 p-8 sm:p-10 max-w-4xl mx-auto overflow-hidden relative"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#5F37D7] to-[#447FE7] text-white font-display font-bold flex items-center justify-center shrink-0">
                      ML
                    </div>
                    <div>
                      <div className="font-display font-bold text-base text-[#0B0F26]">
                        {TESTIMONIALS_PLACEHOLDERS[testimonialIndex].name}
                      </div>
                      <div className="text-xs text-[#525B7A]">
                        {TESTIMONIALS_PLACEHOLDERS[testimonialIndex].position} ·{' '}
                        {TESTIMONIALS_PLACEHOLDERS[testimonialIndex].company}
                      </div>
                    </div>
                  </div>
                  <div className="text-xs font-medium text-[#5F37D7]">
                    {TESTIMONIALS_PLACEHOLDERS[testimonialIndex].ratingLabel}
                  </div>
                </div>
                <p className="text-lg sm:text-xl text-[#0B0F26] leading-relaxed font-medium">
                  &ldquo;{TESTIMONIALS_PLACEHOLDERS[testimonialIndex].quote}&rdquo;
                </p>

                {!prefersReduced && !carouselPaused && (
                  <motion.div
                    key={`progress-${testimonialIndex}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 5.4, ease: 'linear' }}
                    className="mt-6 h-[2px] w-full bg-gradient-to-r from-[#5F37D7] to-[#447FE7] origin-left rounded-full opacity-75"
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center gap-2 mt-6">
            {TESTIMONIALS_PLACEHOLDERS.map((item, i) => (
              <button
                key={item.id}
                type="button"
                aria-label={`View testimonial ${i + 1}`}
                onClick={() => setTestimonialIndex(i)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  testimonialIndex === i
                    ? 'w-8 bg-gradient-to-r from-[#5F37D7] to-[#447FE7]'
                    : 'w-2 bg-[#0B0F26]/20'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: CALL TO ACTION */}
      <section className="relative py-28 bg-[#050717] text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(60% 80% at 50% 50%, rgba(95, 55, 215, 0.34) 0%, rgba(68, 127, 231, 0.22) 48%, rgba(5, 7, 23, 0) 85%)',
          }}
        />
        <HeroNeuralCanvas variant="cta" className="absolute inset-0 w-full h-full z-0" />

        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <Reveal>
            <motion.div
              animate={prefersReduced ? undefined : { y: [0, -7, 0] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#5F37D7] to-[#447FE7] text-white flex items-center justify-center mx-auto mb-6 shadow-lg shadow-[#5F37D7]/40"
            >
              <Rocket className="w-6 h-6" />
            </motion.div>
            <KineticHeadline
              as="h2"
              text="Have an Idea? Let's Build"
              highlightText="the Future Together."
              darkSurface
              italicHighlight
              className="font-display font-extrabold text-3xl sm:text-5xl leading-tight text-white mb-5"
            />
            <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed mb-9">
              Whether you&apos;re exploring AI, developing innovative products, or transforming your
              business, MindLyft AI is ready to collaborate.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => onOpenCollab('Start a Project')}
                className="btn-shimmer inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-[#5F37D7] to-[#447FE7] shadow-lg shadow-[#5F37D7]/30 hover:brightness-110 transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                Start a Project
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenCollab('General Contact')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm sm:text-base font-semibold text-white border border-white/25 bg-[#0C1232]/85 hover:bg-white/18 transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                Contact Us
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
