import { useState, type ComponentType } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bot,
  BrainCircuit,
  Building2,
  CheckCircle2,
  Code2,
  Compass,
  Cpu,
  Download,
  Globe,
  LineChart,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Smartphone,
  Users,
  Workflow,
} from 'lucide-react';
import {
  CascadeWaveItem,
  ClipCurtain,
  DirectionalGlide,
  PerspectiveFlipCard,
} from '../components/EurekaAnimations';
import { LiquidGlassWaveCanvas } from '../components/LiquidGlassWaveCanvas';
import {
  KineticHeadline,
  Reveal,
  SectionHeading,
  SpotlightCard,
} from '../components/MotionPrimitives';
import {
  DEPARTMENTS,
  MINDLYFT_OFFICIAL_CONTACT,
  PORTFOLIO_CLIENTS,
  PORTFOLIO_DELIVERY_ROADMAP,
  PORTFOLIO_LEADERSHIP,
  PORTFOLIO_NINE_PLATFORMS,
  PORTFOLIO_TWELVE_SERVICES,
  type PortfolioServiceOffering,
} from '../data/mindlyftData';

interface PortfolioPageProps {
  onNavigate: (path: string) => void;
  onOpenCollab: (topic?: string) => void;
}

const SERVICE_ICONS: Record<
  PortfolioServiceOffering['iconKey'],
  ComponentType<{ className?: string }>
> = {
  compass: Compass,
  bot: Bot,
  workflow: Workflow,
  message: MessageSquare,
  brain: BrainCircuit,
  cpu: Cpu,
  book: BookOpen,
  chart: LineChart,
  code: Code2,
  users: Users,
  globe: Globe,
  smartphone: Smartphone,
};

type PlatformFilter = 'all' | 'enterprise' | 'talent' | 'growth';

const PLATFORM_FILTER_MAP: Record<string, PlatformFilter> = {
  CALIBIUPX: 'talent',
  EMELLOS: 'growth',
  AWFICIO: 'enterprise',
  AWFISHUB: 'enterprise',
  RILLET: 'growth',
  'PLACEMENT ASSISTANCE SOFTWARE': 'talent',
  'AI-POWERED RECRUITMENT PLATFORM': 'talent',
  'MINDLYFT CRM': 'growth',
  'MINDLYFT ERP': 'enterprise',
};

const PLATFORM_TABS: { id: PlatformFilter; label: string }[] = [
  { id: 'all', label: 'All 9 Platforms' },
  { id: 'enterprise', label: 'Operations & ERP' },
  { id: 'talent', label: 'Assessment & Hiring' },
  { id: 'growth', label: 'Finance & Growth' },
];

export function PortfolioPage({ onNavigate, onOpenCollab }: PortfolioPageProps) {
  const prefersReduced = useReducedMotion();
  const [platformFilter, setPlatformFilter] = useState<PlatformFilter>('all');

  const visiblePlatforms =
    platformFilter === 'all'
      ? PORTFOLIO_NINE_PLATFORMS
      : PORTFOLIO_NINE_PLATFORMS.filter(
          (item) => PLATFORM_FILTER_MAP[item.name] === platformFilter
        );

  return (
    <div className="bg-white text-[#0B0F26]">
      {/* 1. Hero with 3D Refractive Liquid-Glass Wave Animation */}
      <section className="relative pt-36 pb-24 sm:pt-44 sm:pb-32 bg-[#04050E] text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(65% 60% at 62% 52%, rgba(68, 127, 231, 0.18) 0%, rgba(95, 55, 215, 0.14) 45%, rgba(4, 5, 14, 0) 78%)',
          }}
        />
        <LiquidGlassWaveCanvas className="absolute inset-0 w-full h-full z-0" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#04050E]/55 via-transparent to-[#04050E]/85 pointer-events-none z-[1]"
        />

        <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 text-center">
          <Reveal>
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#C8D5FF]/85 mb-5">
              MindLyft AI · Official Portfolio
            </p>
            <KineticHeadline
              as="h1"
              text="AI for Business Automation"
              highlightText="& IT Solutions."
              darkSurface
              stackHighlight
              immediate
              className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[56px] leading-[1.08] tracking-tight text-white max-w-4xl mx-auto mb-6"
            />
            <p className="text-base sm:text-xl text-[#D1D7EE] max-w-2xl mx-auto leading-relaxed">
              Intelligent systems. Smarter workflows. Better business outcomes.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => onOpenCollab('Portfolio Partnership')}
                className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full text-sm font-medium text-white bg-gradient-to-r from-[#5F37D7] to-[#447FE7] hover:brightness-110 shadow-[0_0_32px_-8px_rgba(68,127,231,0.65)] transition-all duration-300 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4 text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <a
                href={MINDLYFT_OFFICIAL_CONTACT.pdfPath}
                download="MindLyftAI_Business_Automation_IT_Solutions.pdf"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-sm font-medium text-white/90 bg-[#0B0F26]/75 border border-white/20 hover:border-[#447FE7]/75 hover:bg-[#12183B]/90 transition-all duration-300 whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4 text-[#447FE7]" />
                <span>Download Official Portfolio PDF</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Leadership — "The People Behind the Intelligence" */}
      <section id="about" className="py-20 bg-white border-b border-[#0B0F26]/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeading
            kicker="Leadership"
            title="The People Behind"
            highlight="the Intelligence"
            description="MindLyft AI is led by a team that brings together public leadership, education and technology, guiding how we build intelligent solutions for businesses and institutions."
            align="center"
            className="mb-14"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {PORTFOLIO_LEADERSHIP.map((leader, idx) => {
              const avatarGradient =
                leader.accent === 'purple'
                  ? 'from-[#5F37D7] to-[#7B56E8]'
                  : leader.accent === 'blue'
                    ? 'from-[#447FE7] to-[#5E97F6]'
                    : 'from-[#5F37D7] to-[#447FE7]';

              return (
                <PerspectiveFlipCard
                  key={leader.id}
                  delay={idx * 0.08}
                  tiltDirection={idx === 0 ? 'left' : idx === 2 ? 'right' : 'left'}
                >
                  <SpotlightCard className="group h-full rounded-2xl bg-[#F7F8FC] border border-[#0B0F26]/10 hover:bg-white hover:border-[#5F37D7]/45 hover:shadow-xl transition-all p-7">
                    <div>
                      <div className="flex items-center gap-4 mb-6">
                        <div
                          className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${avatarGradient} text-white flex items-center justify-center font-display font-bold text-lg tracking-tight shadow-md transition-transform duration-300 group-hover:scale-105`}
                        >
                          {leader.initials}
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-[#5F37D7]">{leader.role}</div>
                          <h3 className="font-display font-bold text-xl text-[#0B0F26]">
                            {leader.name}
                          </h3>
                        </div>
                      </div>
                      <p className="text-sm text-[#525B7A] leading-relaxed">{leader.credential}</p>
                    </div>
                  </SpotlightCard>
                </PerspectiveFlipCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Our Services & Solutions — "Twelve ways we put AI to work" */}
      <section className="py-20 bg-[#F7F8FC] border-b border-[#0B0F26]/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <SectionHeading
              kicker="Our Services & Solutions"
              title="Twelve Ways We Put"
              highlight="AI to Work"
              description="End-to-end artificial intelligence engineering, automation pipelines, and full-stack software built for real business outcomes."
            />
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#5F37D7] hover:text-[#447FE7] whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-end"
            >
              <span>Full Services Directory</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PORTFOLIO_TWELVE_SERVICES.map((service, idx) => {
              const Icon = SERVICE_ICONS[service.iconKey];
              return (
                <CascadeWaveItem key={service.number} index={idx}>
                  <SpotlightCard className="group h-full rounded-2xl bg-white border border-[#0B0F26]/10 hover:border-[#5F37D7]/45 hover:shadow-lg transition-all p-6">
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-5">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#5F37D7] to-[#447FE7] text-white flex items-center justify-center shadow-sm transition-transform duration-300 group-hover:scale-105">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="font-mono-tabular text-xs font-semibold text-[#5F37D7]">
                          {service.number}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-lg text-[#0B0F26] mb-2">
                        {service.title}
                      </h3>
                      <p className="text-sm text-[#525B7A] leading-relaxed mb-5">
                        {service.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenCollab(service.title)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5F37D7] hover:text-[#447FE7] cursor-pointer"
                    >
                      <span>Discuss Solution</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </button>
                  </SpotlightCard>
                </CascadeWaveItem>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Our Delivery Roadmap — 3-Step Animated Pipeline */}
      <section id="journey" className="py-20 bg-[#080B1A] text-white relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] h-[320px] rounded-full blur-3xl opacity-25 pointer-events-none"
          style={{
            background: 'radial-gradient(circle, #5F37D7 0%, #447FE7 50%, transparent 72%)',
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeading
            kicker="Our Delivery Roadmap"
            title="From Discovery to"
            highlight="Production Deployment"
            description="A disciplined three-stage execution model engineered for speed, reliability, and measurable ROI."
            dark
            align="center"
            className="mb-14"
          />

          <div className="relative">
            {/* Desktop horizontal SVG pulse line across the 3 steps */}
            <div className="hidden md:block absolute top-11 left-12 right-12 h-6 pointer-events-none z-0">
              <svg viewBox="0 0 1000 24" preserveAspectRatio="none" className="w-full h-full">
                <defs>
                  <linearGradient id="portfolioRoadmapGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#5F37D7" />
                    <stop offset="100%" stopColor="#447FE7" />
                  </linearGradient>
                </defs>
                <line
                  x1="0"
                  y1="12"
                  x2="1000"
                  y2="12"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="2"
                />
                <motion.line
                  x1="0"
                  y1="12"
                  x2="1000"
                  y2="12"
                  stroke="url(#portfolioRoadmapGrad)"
                  strokeWidth="2.5"
                  initial={prefersReduced ? false : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.01 }}
                  transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
                />
                {!prefersReduced && (
                  <circle r="4.5" fill="#98BAFF">
                    <animateMotion dur="3.2s" repeatCount="indefinite" path="M0,12 L1000,12" />
                  </circle>
                )}
              </svg>
            </div>

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-7">
              {PORTFOLIO_DELIVERY_ROADMAP.map((item, idx) => (
                <DirectionalGlide key={item.step} from="bottom" delay={idx * 0.1}>
                  <SpotlightCard
                    dark
                    className="group h-full rounded-2xl bg-white/[0.04] border border-white/12 hover:border-[#447FE7]/60 hover:bg-white/[0.07] transition-all p-7"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 text-xs pb-4 mb-5 border-b border-white/10">
                        <span className="font-mono-tabular font-semibold text-[#98BAFF]">
                          {item.step}
                        </span>
                        <span className="text-white/65 font-medium">{item.phase}</span>
                      </div>
                      <h3 className="font-display font-bold text-2xl text-white mb-3">
                        {item.title}
                      </h3>
                      <p className="text-sm text-white/75 leading-relaxed">{item.description}</p>
                    </div>
                  </SpotlightCard>
                </DirectionalGlide>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Our Products · 9 Platforms */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <SectionHeading
              kicker="Our Products · 9 Platforms"
              title="Intelligent Products."
              highlight="Connected Business Operations."
              description="A suite of digital platforms designed to simplify business processes, improve productivity and enable smarter decision-making."
            />

            <div
              className="flex flex-wrap gap-2 shrink-0"
              role="tablist"
              aria-label="Filter product platforms"
            >
              {PLATFORM_TABS.map((tab) => {
                const active = platformFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setPlatformFilter(tab.id)}
                    className={`relative px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'text-white'
                        : 'bg-[#F7F8FC] text-[#525B7A] border border-[#0B0F26]/10 hover:text-[#0B0F26]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="portfolioPlatformFilterPill"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#5F37D7] to-[#447FE7] z-0"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            <AnimatePresence mode="popLayout">
              {visiblePlatforms.map((platform, idx) => (
                <motion.div
                  key={platform.name}
                  layout
                  initial={prefersReduced ? false : { opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReduced ? undefined : { opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <PerspectiveFlipCard
                    delay={idx * 0.04}
                    tiltDirection={idx % 2 === 0 ? 'left' : 'right'}
                    className="h-full"
                  >
                    <SpotlightCard className="group h-full rounded-2xl bg-[#F7F8FC] border border-[#0B0F26]/10 hover:bg-white hover:border-[#5F37D7]/45 hover:shadow-xl transition-all overflow-hidden">
                      <div>
                        {/* Gradient Header Strip */}
                        <div className="bg-gradient-to-r from-[#5F37D7] to-[#447FE7] px-6 py-4 text-white flex items-center justify-between gap-3">
                          <h3 className="font-display font-bold text-base tracking-tight leading-snug">
                            {platform.name}
                          </h3>
                          <span className="font-mono-tabular text-xs font-semibold text-white/85 shrink-0">
                            {platform.number}
                          </span>
                        </div>

                        <div className="p-6">
                          <div className="text-xs font-semibold text-[#5F37D7] mb-2">
                            {platform.category}
                          </div>
                          <p className="text-sm text-[#525B7A] leading-relaxed mb-5">
                            {platform.summary}
                          </p>

                          <ul className="space-y-2 text-xs text-[#0B0F26]/85 border-t border-[#0B0F26]/8 pt-4">
                            {platform.features.map((feat) => (
                              <li key={feat} className="flex items-start gap-2">
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#447FE7] shrink-0 mt-0.5" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="px-6 pb-6 pt-2 flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => onOpenCollab(`Demo Request: ${platform.name}`)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5F37D7] hover:text-[#447FE7] cursor-pointer whitespace-nowrap"
                        >
                          <span>Request Demo</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                        </button>

                        {platform.productSlug && (
                          <button
                            type="button"
                            onClick={() => onNavigate(`/products/${platform.productSlug}`)}
                            className="text-xs font-semibold text-[#0B0F26]/70 hover:text-[#0B0F26] cursor-pointer whitespace-nowrap"
                          >
                            Product Details
                          </button>
                        )}
                      </div>
                    </SpotlightCard>
                  </PerspectiveFlipCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 6. R&D Divisions & Engineering Foundations */}
      <section className="py-20 bg-[#F7F8FC] border-y border-[#0B0F26]/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <SectionHeading
              kicker="R&D & Engineering Divisions"
              title="Multidisciplinary Labs Behind"
              highlight="Every Deployment"
              description="Six specialized engineering and research divisions connecting applied AI, robotics, drones, mobile, web, and rapid hardware prototyping."
            />
            <button
              type="button"
              onClick={() => onNavigate('/rd')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#5F37D7] hover:text-[#447FE7] whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-end"
            >
              <span>Explore R&amp;D Division</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DEPARTMENTS.map((dept, idx) => (
              <ClipCurtain key={dept.slug} direction="up" delay={idx * 0.05}>
                <SpotlightCard className="group h-full rounded-2xl bg-white border border-[#0B0F26]/10 hover:border-[#5F37D7]/45 hover:shadow-lg transition-all p-6">
                  <div>
                    <div className="font-mono-tabular text-xs font-semibold text-[#5F37D7] mb-2">
                      {dept.index} · {dept.title}
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#0B0F26] mb-2">
                      {dept.tagline}
                    </h3>
                    <p className="text-sm text-[#525B7A] leading-relaxed mb-4">
                      {dept.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/departments/${dept.slug}`)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5F37D7] hover:text-[#447FE7] cursor-pointer"
                  >
                    <span>Department Blueprint</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </button>
                </SpotlightCard>
              </ClipCurtain>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Our Clients — "Trusted by Businesses. Built for Real-World Impact." */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeading
            kicker="Our Clients · 100+ Trusted Partners"
            title="Trusted by Businesses."
            highlight="Built for Real-World Impact."
            align="center"
            className="mb-12"
          />

          {/* Continuous animated partner marquee */}
          <div className="relative overflow-hidden py-4 mb-10 border-y border-[#0B0F26]/8">
            <div className="flex w-max animate-marquee-left hover:[animation-play-state:paused]">
              {[...PORTFOLIO_CLIENTS, ...PORTFOLIO_CLIENTS].map((client, idx) => (
                <div
                  key={`marquee-${client.name}-${idx}`}
                  className="mx-6 flex items-center gap-3 whitespace-nowrap"
                >
                  <Building2 className="w-4 h-4 text-[#5F37D7] shrink-0" />
                  <span className="font-display font-bold text-base text-[#0B0F26]">
                    {client.name}
                  </span>
                  <span className="text-xs text-[#525B7A]">· {client.sector}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PORTFOLIO_CLIENTS.map((client, idx) => (
              <CascadeWaveItem key={client.name} index={idx}>
                <div className="rounded-2xl bg-[#F7F8FC] border border-[#0B0F26]/10 hover:bg-white hover:border-[#5F37D7]/40 hover:shadow-md transition-all px-6 py-5 flex items-center justify-between gap-4">
                  <div>
                    <div className="font-display font-bold text-base text-[#0B0F26]">
                      {client.name}
                    </div>
                    <div className="text-xs text-[#525B7A] mt-0.5">{client.sector}</div>
                  </div>
                  <span className="font-mono-tabular text-xs font-semibold text-[#5F37D7] shrink-0">
                    0{idx + 1}
                  </span>
                </div>
              </CascadeWaveItem>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Contact Us — "Let's Build Something Intelligent." */}
      <section className="py-20 bg-[#080B1A] text-white overflow-hidden relative">
        <div
          aria-hidden="true"
          className="absolute -bottom-24 right-0 w-96 h-96 rounded-full blur-3xl opacity-25 pointer-events-none"
          style={{
            background: 'radial-gradient(circle, #5F37D7 0%, #447FE7 45%, transparent 72%)',
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <DirectionalGlide from="left" className="lg:col-span-6">
              <SectionHeading
                kicker="Contact Us"
                title="Let's Build Something"
                highlight="Intelligent."
                description="Ready to automate your business, streamline operations and unlock the potential of AI? Let's discuss your requirements."
                dark
              />

              <p className="mt-6 font-display font-semibold text-base text-[#98BAFF]">
                {MINDLYFT_OFFICIAL_CONTACT.tagline}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => onOpenCollab('Portfolio Partnership')}
                  className="btn-shimmer px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#5F37D7] to-[#447FE7] hover:brightness-110 transition-all cursor-pointer shadow-lg shadow-[#5F37D7]/30 whitespace-nowrap shrink-0"
                >
                  Start a Project
                </button>
                <a
                  href={MINDLYFT_OFFICIAL_CONTACT.pdfPath}
                  download="MindLyftAI_Business_Automation_IT_Solutions.pdf"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white border border-white/25 hover:bg-white/10 transition-all whitespace-nowrap shrink-0"
                >
                  <Download className="w-4 h-4 text-[#98BAFF]" />
                  <span>Download Portfolio PDF</span>
                </a>
              </div>
            </DirectionalGlide>

            <DirectionalGlide from="right" delay={0.1} className="lg:col-span-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href={MINDLYFT_OFFICIAL_CONTACT.phoneHref}
                  className="rounded-2xl bg-white/[0.04] border border-white/12 hover:border-[#447FE7]/60 p-5 transition-colors block"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#98BAFF] mb-1.5">
                    <Phone className="w-3.5 h-3.5" />
                    <span>Phone</span>
                  </div>
                  <div className="font-display font-bold text-base text-white">
                    {MINDLYFT_OFFICIAL_CONTACT.phone}
                  </div>
                </a>

                <a
                  href={MINDLYFT_OFFICIAL_CONTACT.emailHref}
                  className="rounded-2xl bg-white/[0.04] border border-white/12 hover:border-[#447FE7]/60 p-5 transition-colors block"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#98BAFF] mb-1.5">
                    <Mail className="w-3.5 h-3.5" />
                    <span>Email</span>
                  </div>
                  <div className="font-display font-bold text-base text-white break-all">
                    {MINDLYFT_OFFICIAL_CONTACT.email}
                  </div>
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href={MINDLYFT_OFFICIAL_CONTACT.websiteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl bg-white/[0.04] border border-white/12 hover:border-[#447FE7]/60 p-5 transition-colors block"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#98BAFF] mb-1.5">
                    <Globe className="w-3.5 h-3.5" />
                    <span>Website</span>
                  </div>
                  <div className="font-display font-bold text-base text-white">
                    {MINDLYFT_OFFICIAL_CONTACT.website}
                  </div>
                </a>

                <div className="rounded-2xl bg-white/[0.04] border border-white/12 p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#98BAFF] mb-1.5">
                    <Building2 className="w-3.5 h-3.5" />
                    <span>Other Branches</span>
                  </div>
                  <div className="font-display font-bold text-base text-white">
                    {MINDLYFT_OFFICIAL_CONTACT.branches}
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-white/[0.04] border border-white/12 p-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#98BAFF] mb-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Head Office</span>
                </div>
                <p className="text-sm text-white/80 leading-relaxed">
                  {MINDLYFT_OFFICIAL_CONTACT.headOffice}
                </p>
              </div>
            </DirectionalGlide>
          </div>
        </div>
      </section>
    </div>
  );
}
