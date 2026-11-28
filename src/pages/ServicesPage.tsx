import { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Bot,
  BrainCircuit,
  Building2,
  CheckCircle2,
  Code2,
  Cpu,
  Globe,
  Plane,
  Smartphone,
  Sparkles,
  Workflow,
  Wrench,
} from 'lucide-react';
import { Reveal } from '../components/MotionPrimitives';
import { SERVICES } from '../data/mindlyftData';

interface ServicesPageProps {
  onNavigate: (path: string) => void;
  onOpenCollab: (topic?: string) => void;
}

const SERVICE_ICONS: Record<string, typeof BrainCircuit> = {
  'ai-ml': BrainCircuit,
  'generative-ai': Sparkles,
  'agentic-ai': Cpu,
  'intelligent-automation': Workflow,
  'custom-software': Code2,
  'web-development': Globe,
  'mobile-app': Smartphone,
  'robotics-solutions': Bot,
  'drone-technology': Plane,
  prototyping: Wrench,
  'data-analytics': BarChart3,
  'enterprise-tech': Building2,
};

export function ServicesPage({ onNavigate, onOpenCollab }: ServicesPageProps) {
  const categories = ['All', ...Array.from(new Set(SERVICES.map((s) => s.category)))];
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [expandedId, setExpandedId] = useState<string | null>(SERVICES[0].id);

  const visibleServices =
    selectedCategory === 'All'
      ? SERVICES
      : SERVICES.filter((s) => s.category === selectedCategory);

  return (
    <div className="bg-white text-[#0B0F26] pt-24">
      {/* Header */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-[#F7F8FC] to-white border-b border-[#0B0F26]/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold text-[#5F37D7] mb-3">MindLyft AI Services</p>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl leading-tight text-[#0B0F26] max-w-3xl mb-5">
              Comprehensive AI, Software &amp; Hardware Engineering Services
            </h1>
            <p className="text-lg text-[#525B7A] max-w-3xl leading-relaxed">
              Twelve specialized technology practices designed to help organisations automate
              workflows, deploy applied AI, engineer custom platforms, and prototype physical
              systems.
            </p>
          </Reveal>

          <div className="flex flex-wrap gap-2 mt-10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-[#5F37D7] to-[#447FE7] text-white'
                    : 'bg-white text-[#525B7A] border border-[#0B0F26]/10 hover:text-[#0B0F26]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visibleServices.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.id] || Cpu;
            const isExpanded = expandedId === service.id;

            return (
              <Reveal key={service.id} delay={idx * 0.03}>
                <article
                  className={`h-full rounded-2xl border p-7 flex flex-col justify-between transition-all duration-300 ${
                    isExpanded
                      ? 'bg-[#F7F8FC] border-[#5F37D7]/45 shadow-lg'
                      : 'bg-white border-[#0B0F26]/10 hover:border-[#447FE7]/50 hover:shadow-md'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#5F37D7] to-[#447FE7] text-white flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-medium text-[#525B7A]">
                        {service.category}
                      </span>
                    </div>

                    <h2 className="font-display font-bold text-xl text-[#0B0F26] mb-2.5">
                      {service.title}
                    </h2>
                    <p className="text-sm text-[#525B7A] leading-relaxed mb-5">
                      {service.description}
                    </p>

                    <div className="space-y-4 pt-4 border-t border-[#0B0F26]/8">
                      <div>
                        <div className="text-xs font-semibold text-[#5F37D7] mb-2">
                          Key Capabilities
                        </div>
                        <ul className="space-y-1.5 text-xs text-[#0B0F26]/85">
                          {service.capabilities.map((cap) => (
                            <li key={cap} className="flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#447FE7] shrink-0 mt-0.5" />
                              <span>{cap}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <div className="text-xs font-semibold text-[#447FE7] mb-2">
                          Business Benefits
                        </div>
                        <ul className="space-y-1.5 text-xs text-[#525B7A]">
                          {service.benefits.map((b) => (
                            <li key={b} className="flex items-start gap-2">
                              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#5F37D7] shrink-0" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#0B0F26]/8 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setExpandedId(service.id);
                        onOpenCollab(service.title);
                      }}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-[#5F37D7] to-[#447FE7] hover:brightness-105 transition-all cursor-pointer"
                    >
                      Explore Service
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate(`/departments/${service.departmentSlug}`)}
                      className="text-xs font-semibold text-[#525B7A] hover:text-[#5F37D7] transition-colors cursor-pointer"
                    >
                      View Lab
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
