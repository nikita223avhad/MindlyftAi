import { useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import {
  ArrowRight,
  Bot,
  BrainCircuit,
  Building2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Compass,
  Cpu,
  Eye,
  GraduationCap,
  Handshake,
  Layers,
  Lightbulb,
  Plane,
  Rocket,
  ShieldCheck,
  Smartphone,
  Target,
  Users,
  Workflow,
  Wrench,
} from 'lucide-react';
import { HeroNeuralCanvas } from '../components/HeroNeuralCanvas';
import { Reveal, SmartImage } from '../components/MotionPrimitives';
import { ProductDashboardMockup } from '../components/ProductDashboardMockup';
import {
  DEPARTMENTS,
  FUTURE_CAPABILITIES,
  IMAGES,
  PARTNER_SLOTS,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  PRODUCTS,
  TESTIMONIALS_PLACEHOLDERS,
} from '../data/mindlyftData';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onOpenCollab: (topic?: string) => void;
}

const CAPABILITY_ICONS = [BrainCircuit, Workflow, Bot, Cpu, Layers];

export function HomePage({ onNavigate, onOpenCollab }: HomePageProps) {
  const prefersReduced = useReducedMotion();
  const { scrollY } = useScroll();
  const heroTextY = useTransform(scrollY, [0, 600], [0, prefersReduced ? 0 : 72]);
  const heroOpacity = useTransform(scrollY, [0, 520], [1, prefersReduced ? 1 : 0.3]);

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

  const deptIcon = (slug: string) => {
    switch (slug) {
      case 'ai-lab':
        return BrainCircuit;
      case 'robotics':
        return Bot;
      case 'drones':
        return Plane;
      case 'app-development':
        return Smartphone;
      case 'software-development':
        return Code2;
      default:
        return Wrench;
    }
  };

  return (
    <div className="bg-white text-[#0B0F26]">
      {/* SECTION 1: HERO SECTION – FUTURE OF AI */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-[#070A19] text-white pt-20 pb-16">
        {/* Deep purple-blue radial atmosphere */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(65% 60% at 75% 40%, rgba(95, 55, 215, 0.28) 0%, rgba(68, 127, 231, 0.16) 45%, rgba(7, 10, 25, 0) 80%)',
          }}
        />
        <HeroNeuralCanvas variant="hero" className="absolute inset-0 w-full h-full z-0" />

        <motion.div
          style={{ y: heroTextY, opacity: heroOpacity }}
          className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full"
        >
          <div className="max-w-3xl">
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="text-xs sm:text-sm font-semibold tracking-wide text-[#447FE7] mb-5"
            >
              MindLyft AI · Artificial Intelligence, Robotics &amp; R&amp;D
            </motion.p>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[62px] leading-[1.06] tracking-tight text-white mb-6"
            >
              Intelligence That Inspires.{' '}
              <span className="bg-gradient-to-r from-white via-[#B8CFFF] to-[#447FE7] bg-clip-text text-transparent">
                Innovation That Transforms.
              </span>
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16 }}
              className="text-base sm:text-lg lg:text-xl text-white/80 leading-relaxed max-w-2xl mb-9"
            >
              At MindLyft AI, we turn ambitious ideas into intelligent solutions through Artificial
              Intelligence, Robotics, Automation, and Advanced Technology.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24 }}
              className="flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() => onNavigate('/portfolio')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-[#5F37D7] to-[#447FE7] shadow-lg shadow-[#5F37D7]/30 hover:brightness-110 transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore Our Innovation
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onOpenCollab('General Collaboration')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-white border border-white/25 bg-white/8 backdrop-blur-sm hover:bg-white/15 transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                Let&apos;s Collaborate
              </button>
            </motion.div>

            {/* Verified company scope summary (no fabricated vanity numbers) */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="mt-14 pt-8 border-t border-white/12 grid grid-cols-2 sm:grid-cols-3 gap-6 max-w-xl"
            >
              <div>
                <div className="font-mono-tabular text-2xl font-bold text-white">06</div>
                <div className="text-xs text-white/65 mt-0.5">Technology Departments</div>
              </div>
              <div>
                <div className="font-mono-tabular text-2xl font-bold text-white">06</div>
                <div className="text-xs text-white/65 mt-0.5">Business Products in Roadmap</div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="font-mono-tabular text-2xl font-bold text-white">12</div>
                <div className="text-xs text-white/65 mt-0.5">Enterprise &amp; R&amp;D Services</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* SECTION 2: TAGLINE / BRAND STATEMENT */}
      <section className="py-24 sm:py-28 bg-white border-b border-[#0B0F26]/8">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 text-center">
          <Reveal>
            <div className="w-16 h-1 bg-gradient-to-r from-[#5F37D7] to-[#447FE7] mx-auto rounded-full mb-8" />
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-[54px] leading-[1.1] tracking-tight text-[#0B0F26] max-w-4xl mx-auto">
              Where Human Intelligence Meets{' '}
              <span className="bg-gradient-to-r from-[#5F37D7] to-[#447FE7] bg-clip-text text-transparent">
                Artificial Intelligence.
              </span>
            </h2>
            <p className="mt-6 text-lg sm:text-xl text-[#525B7A] max-w-3xl mx-auto leading-relaxed">
              We combine human creativity, advanced technology, and intelligent engineering to build
              solutions that shape tomorrow.
            </p>
          </Reveal>
        </div>
      </section>

      {/* SECTION 3: COLLABORATIONS AND PARTNERS */}
      <section className="py-20 bg-[#F7F8FC] border-b border-[#0B0F26]/8 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 mb-10">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#5F37D7] mb-2">
                  Collaborations &amp; Partners
                </p>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0B0F26]">
                  Building the Future Together
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#525B7A] max-w-xl">
                Strong partnerships and meaningful collaborations help us turn innovative ideas into
                real-world impact.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Horizontal animated slider with approved-asset placeholder slots */}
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
                  className="group w-72 shrink-0 rounded-2xl bg-white border border-[#0B0F26]/10 p-6 transition-all duration-300 hover:border-[#5F37D7]/40 hover:shadow-lg grayscale hover:grayscale-0"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#5F37D7] to-[#447FE7] text-white flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-medium text-[#525B7A]">
                      {slot.category}
                    </span>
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
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <Reveal className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold text-[#5F37D7] mb-2">About MindLyft AI</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[42px] leading-tight text-[#0B0F26] mb-6">
                Who We Are
              </h2>
              <p className="text-base sm:text-lg text-[#525B7A] leading-relaxed mb-4">
                MindLyft AI is a purpose-driven technology company that builds AI-powered solutions
                to elevate business intelligence, automate complex workflows, and humanise digital
                experiences.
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
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#5F37D7] to-[#447FE7] hover:brightness-105 transition-all whitespace-nowrap shrink-0 cursor-pointer"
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
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-6">
              <div className="h-full min-h-[340px] rounded-2xl overflow-hidden border border-[#0B0F26]/10 shadow-xl bg-[#0B0F26]">
                <SmartImage
                  src={IMAGES.aboutCore}
                  alt="MindLyft AI neural intelligence core architecture"
                  fallbackTitle="MindLyft AI Core Architecture"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 5: OUR VISION AND MISSION */}
      <section className="py-24 bg-[#F7F8FC] border-y border-[#0B0F26]/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-semibold text-[#5F37D7] mb-2">Purpose &amp; Direction</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0B0F26]">
                Our Vision and Mission
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Reveal>
              <div className="group h-full rounded-2xl bg-white border border-[#0B0F26]/10 p-8 sm:p-10 transition-all duration-300 hover:-translate-y-1 hover:border-[#5F37D7]/40 hover:shadow-xl">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#5F37D7] to-[#447FE7] text-white flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-105">
                  <Eye className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-2xl text-[#0B0F26] mb-4">Our Vision</h3>
                <p className="text-lg text-[#525B7A] leading-relaxed">
                  &ldquo;To transform how businesses think, act, and grow by making intelligent
                  technology accessible, practical, and empowering.&rdquo;
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="group h-full rounded-2xl bg-white border border-[#0B0F26]/10 p-8 sm:p-10 transition-all duration-300 hover:-translate-y-1 hover:border-[#447FE7]/40 hover:shadow-xl">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#447FE7] to-[#5F37D7] text-white flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-105">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-2xl text-[#0B0F26] mb-4">Our Mission</h3>
                <ul className="space-y-3 text-base text-[#525B7A]">
                  <li className="flex items-start gap-3">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#5F37D7] shrink-0" />
                    <span>Simplify complex business challenges with intelligent automation.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#447FE7] shrink-0" />
                    <span>Build secure, scalable, and user-centric AI solutions.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#5F37D7] shrink-0" />
                    <span>Deliver products that drive measurable outcomes.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#447FE7] shrink-0" />
                    <span>Enable organisations to thrive in the age of smart technology.</span>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 6: HOW MINDLYFT AI SEES THE FUTURE */}
      <section className="py-24 bg-[#080B1A] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="max-w-2xl mb-14">
              <p className="text-xs font-semibold text-[#447FE7] mb-2">
                How MindLyft AI Sees the Future
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[44px] leading-tight text-white">
                Beyond Technology. Into Possibilities.
              </h2>
            </div>
          </Reveal>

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
                  className={`group text-left rounded-2xl p-6 border transition-all duration-300 flex flex-col justify-between cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-br from-[#5F37D7] to-[#447FE7] border-white/25 -translate-y-1.5 shadow-2xl shadow-[#5F37D7]/30'
                      : 'bg-white/5 border-white/10 hover:bg-white/10'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center transition-transform duration-300 ${
                          isActive
                            ? 'bg-white text-[#5F37D7] scale-110'
                            : 'bg-white/10 text-white group-hover:scale-105'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono-tabular text-xs font-semibold text-white/65">
                        {cap.number}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-lg text-white mb-2">
                      {cap.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-white/80">{cap.summary}</p>
                  </div>

                  <div
                    className={`mt-5 pt-4 border-t border-white/15 text-xs leading-relaxed transition-opacity duration-300 ${
                      isActive ? 'text-white opacity-100' : 'text-white/60 opacity-85'
                    }`}
                  >
                    {cap.detail}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 7: OUR DEPARTMENTS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="max-w-2xl mb-14">
              <p className="text-xs font-semibold text-[#5F37D7] mb-2">Our Departments</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0B0F26] mb-3">
                Explore Our Technology Departments
              </h2>
              <p className="text-base text-[#525B7A]">
                From intelligent algorithms to physical automation, our teams transform ideas into
                practical technology solutions.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {DEPARTMENTS.map((dept, idx) => {
              const Icon = deptIcon(dept.slug);
              return (
                <Reveal key={dept.slug} delay={idx * 0.05}>
                  <article className="group h-full rounded-2xl bg-white border border-[#0B0F26]/10 overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:border-[#5F37D7]/40 hover:shadow-xl">
                    <div className="relative h-52 overflow-hidden bg-[#0B0F26]">
                      <SmartImage
                        src={dept.image}
                        alt={`${dept.title} visual showcase`}
                        fallbackTitle={dept.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between text-xs text-[#525B7A] mb-2">
                          <span className="font-mono-tabular font-semibold text-[#5F37D7]">
                            Department {dept.index}
                          </span>
                          <Icon className="w-4 h-4 text-[#447FE7]" />
                        </div>
                        <h3 className="font-display font-bold text-xl text-[#0B0F26] mb-2">
                          {dept.title}
                        </h3>
                        <p className="text-sm text-[#525B7A] leading-relaxed mb-6">
                          {dept.description}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onNavigate(`/departments/${dept.slug}`)}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#5F37D7] hover:text-[#447FE7] transition-colors cursor-pointer"
                      >
                        Explore Department
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 8: OUR PORTFOLIO */}
      <section className="py-24 bg-[#F7F8FC] border-y border-[#0B0F26]/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold text-[#5F37D7] mb-2">Our Portfolio</p>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0B0F26] mb-3">
                  Innovation in Action
                </h2>
                <p className="text-base text-[#525B7A]">
                  Discover how MindLyft AI transforms ideas into intelligent solutions, technology
                  products, and practical applications.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/portfolio')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#5F37D7] hover:text-[#447FE7] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Open Full Portfolio Page
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </Reveal>

          {/* Interactive Filter Tabs */}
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
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-[#5F37D7] to-[#447FE7] text-white shadow-sm'
                      : 'bg-white text-[#525B7A] border border-[#0B0F26]/10 hover:text-[#0B0F26] hover:border-[#5F37D7]/40'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredPortfolio.map((item) => (
              <article
                key={item.id}
                className="group rounded-2xl bg-white border border-[#0B0F26]/10 overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="h-56 overflow-hidden bg-[#0B0F26]">
                  <SmartImage
                    src={item.image}
                    alt={item.title}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs text-[#525B7A] mb-2">
                      <span className="font-semibold text-[#5F37D7]">{item.category}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{item.isPlaceholder ? 'Editable Placeholder' : 'Verified Platform'}</span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#0B0F26] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#525B7A] leading-relaxed mb-6">
                      {item.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate(`/departments/${item.departmentSlug}`)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B0F26] hover:text-[#5F37D7] transition-colors cursor-pointer"
                  >
                    View Project
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: OUR FUTURE PRODUCTS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="max-w-2xl mb-14">
              <p className="text-xs font-semibold text-[#5F37D7] mb-2">Our Future Products</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0B0F26] mb-3">
                Intelligent Products. Smarter Businesses.
              </h2>
              <p className="text-base text-[#525B7A]">
                We are building a new generation of intelligent business products designed to
                simplify operations, improve visibility, and support smarter decisions.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {PRODUCTS.map((prod, idx) => (
              <Reveal key={prod.slug} delay={idx * 0.05}>
                <article className="group h-full rounded-2xl bg-[#F7F8FC] border border-[#0B0F26]/10 p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:border-[#447FE7]/50 hover:shadow-xl">
                  <div>
                    <ProductDashboardMockup product={prod} compact />
                    <div className="mt-5">
                      <div className="flex items-center justify-between gap-2 text-xs mb-2">
                        <span className="text-[#525B7A] truncate">{prod.category}</span>
                        <span className="font-semibold text-[#5F37D7] whitespace-nowrap shrink-0">
                          {prod.status}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-xl text-[#0B0F26] mb-2">
                        {prod.name}
                      </h3>
                      <p className="text-sm text-[#525B7A] leading-relaxed mb-6">
                        {prod.shortDescription}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate(`/products/${prod.slug}`)}
                    className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#5F37D7] to-[#447FE7] hover:brightness-105 transition-all cursor-pointer"
                  >
                    Explore Product
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: WHY CHOOSE MINDLYFT AI? */}
      <section className="py-24 bg-[#F7F8FC] border-y border-[#0B0F26]/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="max-w-2xl mb-14">
              <p className="text-xs font-semibold text-[#5F37D7] mb-2">Why Choose MindLyft AI</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0B0F26]">
                What Makes MindLyft AI Different?
              </h2>
            </div>
          </Reveal>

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
                <Reveal key={item.title} delay={idx * 0.06}>
                  <div className="group h-full rounded-2xl bg-white border border-[#0B0F26]/10 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#5F37D7]/40 hover:shadow-lg">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#5F37D7]/12 to-[#447FE7]/15 text-[#5F37D7] flex items-center justify-center mb-5 transition-colors duration-300 group-hover:from-[#5F37D7] group-hover:to-[#447FE7] group-hover:text-white">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#0B0F26] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#525B7A] leading-relaxed">{item.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 11: CLIENT TESTIMONIALS */}
      <section
        className="py-24 bg-white"
        onMouseEnter={() => setCarouselPaused(true)}
        onMouseLeave={() => setCarouselPaused(false)}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-semibold text-[#5F37D7] mb-2">Client Testimonials</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0B0F26]">
                Real Experiences. Real Impact.
              </h2>
            </div>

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

          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translate3d(-${testimonialIndex * 100}%, 0, 0)` }}
            >
              {TESTIMONIALS_PLACEHOLDERS.map((item) => (
                <div key={item.id} className="w-full shrink-0 px-1">
                  <div className="rounded-2xl bg-[#F7F8FC] border border-[#0B0F26]/10 p-8 sm:p-10 max-w-4xl mx-auto">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#5F37D7] to-[#447FE7] text-white font-display font-bold flex items-center justify-center shrink-0">
                          ML
                        </div>
                        <div>
                          <div className="font-display font-bold text-base text-[#0B0F26]">
                            {item.name}
                          </div>
                          <div className="text-xs text-[#525B7A]">
                            {item.position} · {item.company}
                          </div>
                        </div>
                      </div>
                      <div className="text-xs font-medium text-[#5F37D7]">{item.ratingLabel}</div>
                    </div>
                    <p className="text-lg sm:text-xl text-[#0B0F26] leading-relaxed font-medium">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                </div>
              ))}
            </div>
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

      {/* SECTION 12: CALL TO ACTION */}
      <section className="relative py-28 bg-[#070A19] text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(60% 80% at 50% 50%, rgba(95, 55, 215, 0.32) 0%, rgba(68, 127, 231, 0.2) 48%, rgba(7, 10, 25, 0) 85%)',
          }}
        />
        <HeroNeuralCanvas variant="cta" className="absolute inset-0 w-full h-full z-0" />

        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <Reveal>
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#5F37D7] to-[#447FE7] text-white flex items-center justify-center mx-auto mb-6 shadow-lg">
              <Rocket className="w-6 h-6" />
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl leading-tight text-white mb-5">
              Have an Idea? Let&apos;s Build the Future Together.
            </h2>
            <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed mb-9">
              Whether you&apos;re exploring AI, developing innovative products, or transforming your
              business, MindLyft AI is ready to collaborate.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => onOpenCollab('Start a Project')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-[#5F37D7] to-[#447FE7] shadow-lg shadow-[#5F37D7]/30 hover:brightness-110 transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                Start a Project
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenCollab('General Contact')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-white border border-white/25 bg-white/10 hover:bg-white/18 transition-all whitespace-nowrap shrink-0 cursor-pointer"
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
