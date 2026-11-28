import { ArrowRight, Bot, BrainCircuit, Cpu, FlaskConical, Lightbulb, Plane, Wrench } from 'lucide-react';
import { HeroNeuralCanvas } from '../components/HeroNeuralCanvas';
import { Reveal, SmartImage } from '../components/MotionPrimitives';
import { IMAGES } from '../data/mindlyftData';

interface RnDPageProps {
  onNavigate: (path: string) => void;
  onOpenCollab: (topic?: string) => void;
}

export function RnDPage({ onNavigate, onOpenCollab }: RnDPageProps) {
  return (
    <div className="bg-white text-[#0B0F26]">
      {/* Hero */}
      <section className="relative pt-32 pb-24 bg-[#070A19] text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(60% 70% at 75% 45%, rgba(95, 55, 215, 0.3) 0%, rgba(68, 127, 231, 0.16) 50%, rgba(7, 10, 25, 0) 85%)',
          }}
        />
        <HeroNeuralCanvas variant="rd" className="absolute inset-0 w-full h-full z-0" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#447FE7] mb-3">
              MindLyft AI Research &amp; Development
            </p>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[56px] leading-tight text-white mb-6">
              Research Today. Innovate Tomorrow.
            </h1>
            <p className="text-lg text-white/80 leading-relaxed mb-8">
              Our Research and Development division explores emerging technologies, experiments with
              new ideas, and develops practical solutions for tomorrow&apos;s challenges.
            </p>
            <button
              type="button"
              onClick={() => onOpenCollab('R&D Collaboration')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#5F37D7] to-[#447FE7] hover:brightness-110 transition-all cursor-pointer"
            >
              Collaborate With Our Labs
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 1. AI Research Lab, 2. Robotics Research, 3. Drone Research */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-20">
          {/* 1. AI Research Lab */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <Reveal className="lg:col-span-6 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#5F37D7] mb-2">
                <BrainCircuit className="w-4 h-4" />
                <span>01 · AI Research Lab</span>
              </div>
              <h2 className="font-display font-bold text-3xl text-[#0B0F26] mb-4">
                Applied Neural Intelligence &amp; Agentic Reasoning
              </h2>
              <p className="text-base text-[#525B7A] leading-relaxed mb-6">
                Our AI Research Lab investigates domain-grounded generative models, multi-agent
                coordination, and low-latency computer vision designed to run reliably across
                cloud and edge hardware.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/departments/ai-lab')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#5F37D7] hover:text-[#447FE7] cursor-pointer"
              >
                Explore AI Lab Department
                <ArrowRight className="w-4 h-4" />
              </button>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="h-full min-h-[280px] rounded-2xl overflow-hidden border border-[#0B0F26]/10 shadow-lg bg-[#0B0F26]">
                <SmartImage
                  src={IMAGES.aiLab}
                  alt="AI Research Lab visualization"
                  fallbackTitle="AI Research Lab"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>
          </div>

          {/* 2. Robotics Research */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <Reveal delay={0.1} className="lg:col-span-6 order-2 lg:order-1">
              <div className="h-full min-h-[280px] rounded-2xl overflow-hidden border border-[#0B0F26]/10 shadow-lg bg-[#F7F8FC]">
                <SmartImage
                  src={IMAGES.robotics}
                  alt="Robotics Research engineering arm"
                  fallbackTitle="Robotics Research"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>
            <Reveal className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#447FE7] mb-2">
                <Bot className="w-4 h-4" />
                <span>02 · Robotics Research</span>
              </div>
              <h2 className="font-display font-bold text-3xl text-[#0B0F26] mb-4">
                Autonomous Kinematics &amp; Sensor Fusion
              </h2>
              <p className="text-base text-[#525B7A] leading-relaxed mb-6">
                Combining precision mechanical actuation, tactile feedback, and vision-guided
                control loops, our robotics team builds adaptable systems for automated workcells
                and field operations.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/departments/robotics')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#5F37D7] hover:text-[#447FE7] cursor-pointer"
              >
                Explore Robotics Department
                <ArrowRight className="w-4 h-4" />
              </button>
            </Reveal>
          </div>

          {/* 3. Drone Research */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <Reveal className="lg:col-span-6 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#5F37D7] mb-2">
                <Plane className="w-4 h-4" />
                <span>03 · Drone Research</span>
              </div>
              <h2 className="font-display font-bold text-3xl text-[#0B0F26] mb-4">
                Aerial Autonomy &amp; Edge Vision Payloads
              </h2>
              <p className="text-base text-[#525B7A] leading-relaxed mb-6">
                Our UAV division researches GPS-resilient navigation, onboard spatial mapping, and
                real-time anomaly recognition for infrastructure and environmental monitoring.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/departments/drones')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#5F37D7] hover:text-[#447FE7] cursor-pointer"
              >
                Explore Drones Department
                <ArrowRight className="w-4 h-4" />
              </button>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="h-full min-h-[280px] rounded-2xl overflow-hidden border border-[#0B0F26]/10 shadow-lg bg-[#0B0F26]">
                <SmartImage
                  src={IMAGES.drones}
                  alt="Autonomous UAV Drone Research"
                  fallbackTitle="Drone Research"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Emerging Technologies, 5. Product Innovation, 6. Experimental Prototypes, 7. Research Projects */}
      <section className="py-24 bg-[#F7F8FC] border-y border-[#0B0F26]/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold text-[#5F37D7] mb-2">Lab Tracks</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0B0F26] mb-12">
              From Emerging Technology to Tested Prototypes
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {[
              {
                icon: Cpu,
                section: '04 · Emerging Technologies',
                title: 'Edge AI, Digital Twins & Multimodal Systems',
                desc: 'Evaluating next-generation inference accelerators, spatial computing, and synchronized physical-digital telemetry architectures.',
              },
              {
                icon: Lightbulb,
                section: '05 · Product Innovation',
                title: 'Incubating Intelligent Enterprise Platforms',
                desc: 'R&D findings directly power MindLyft AI products including EMELLOS, HRMS, CRMS, ERP, Department Monitoring, and Sales Tracker.',
              },
              {
                icon: Wrench,
                section: '06 · Experimental Prototypes',
                title: 'Rapid CAD, PCB & Embedded Testbeds',
                desc: 'Turning sketches into working physical and software proofs of concept with measurable telemetry before full production.',
              },
              {
                icon: FlaskConical,
                section: '07 · Research Projects',
                title: 'Active Lab Experiments & Collaboration Slots',
                desc: 'Editable Research Track — Reserved for approved MindLyft AI technical notes, benchmarks, and academic co-research outcomes.',
              },
            ].map((card, i) => {
              const Icon = card.icon;
              return (
                <Reveal key={card.section} delay={i * 0.05}>
                  <div className="h-full rounded-2xl bg-white border border-[#0B0F26]/10 p-8">
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#5F37D7] to-[#447FE7] text-white flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-semibold text-[#5F37D7]">{card.section}</span>
                    </div>
                    <h3 className="font-display font-bold text-xl text-[#0B0F26] mb-2.5">
                      {card.title}
                    </h3>
                    <p className="text-sm text-[#525B7A] leading-relaxed">{card.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-10 rounded-2xl overflow-hidden border border-[#0B0F26]/10 bg-white grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 min-h-[240px]">
              <SmartImage
                src={IMAGES.prototyping}
                alt="Experimental prototyping workbench"
                fallbackTitle="Experimental Prototypes"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-center">
              <p className="text-xs font-semibold text-[#5F37D7] mb-2">
                08 · Innovation and Collaboration
              </p>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#0B0F26] mb-3">
                Partner With MindLyft AI R&amp;D
              </h3>
              <p className="text-sm sm:text-base text-[#525B7A] leading-relaxed mb-6">
                Whether you are an enterprise testing a new AI capability, an academic research
                group, or a venture building a hardware-software prototype, our labs are open for
                structured joint R&amp;D.
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenCollab('R&D Collaboration')}
                  className="px-5 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#5F37D7] to-[#447FE7] hover:brightness-105 cursor-pointer"
                >
                  Propose Research Collaboration
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/departments/prototyping')}
                  className="px-5 py-3 rounded-xl text-sm font-semibold text-[#0B0F26] border border-[#0B0F26]/15 hover:border-[#5F37D7] cursor-pointer"
                >
                  Visit Prototyping Lab
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
