import { useState } from 'react';
import { ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import { Reveal, SmartImage } from '../components/MotionPrimitives';
import { ProductDashboardMockup } from '../components/ProductDashboardMockup';
import {
  DEPARTMENTS,
  IMAGES,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  PRODUCTS,
} from '../data/mindlyftData';

interface PortfolioPageProps {
  onNavigate: (path: string) => void;
  onOpenCollab: (topic?: string) => void;
}

export function PortfolioPage({ onNavigate, onOpenCollab }: PortfolioPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((p) => p.category === selectedCategory);

  return (
    <div className="bg-white text-[#0B0F26] pt-24">
      {/* 1. Company Introduction */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-[#F7F8FC] to-white border-b border-[#0B0F26]/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold text-[#5F37D7] mb-3">MindLyft AI Portfolio</p>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[54px] leading-tight text-[#0B0F26] max-w-4xl mb-6">
              Transforming Ideas Into Intelligent Solutions
            </h1>
            <p className="text-lg text-[#525B7A] max-w-3xl leading-relaxed">
              From applied artificial intelligence and enterprise software platforms to autonomous
              robotics and UAV engineering, explore how MindLyft AI translates complex challenges
              into practical systems.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 2. About MindLyft AI */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <Reveal className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold text-[#5F37D7] mb-2">About MindLyft AI</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0B0F26] mb-5">
              Purpose-Driven Engineering
            </h2>
            <p className="text-base text-[#525B7A] leading-relaxed mb-4">
              MindLyft AI is a purpose-driven technology company that builds AI-powered solutions to
              elevate business intelligence, automate complex workflows, and humanise digital
              experiences.
            </p>
            <p className="text-base text-[#525B7A] leading-relaxed mb-6">
              By uniting software engineering, R&amp;D laboratories, robotics, and product
              development inside one collaborative organization, ideas move swiftly from concept and
              prototype to dependable deployment.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#0B0F26]/10">
              <div>
                <div className="font-display font-bold text-lg text-[#5F37D7]">Human-Centric AI</div>
                <p className="text-xs text-[#525B7A] mt-1">
                  Practical automation designed around real organisational workflows.
                </p>
              </div>
              <div>
                <div className="font-display font-bold text-lg text-[#447FE7]">Lab-to-Product</div>
                <p className="text-xs text-[#525B7A] mt-1">
                  Continuous research feeding directly into software and hardware systems.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="h-full min-h-[320px] rounded-2xl overflow-hidden border border-[#0B0F26]/10 shadow-lg bg-[#0B0F26]">
              <SmartImage
                src={IMAGES.aboutCore}
                alt="MindLyft AI technology core"
                fallbackTitle="MindLyft AI Core"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Our Technology Expertise */}
      <section className="py-20 bg-[#F7F8FC] border-y border-[#0B0F26]/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold text-[#5F37D7] mb-2">Core Capabilities</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0B0F26] mb-10">
              Our Technology Expertise
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DEPARTMENTS.map((dept, idx) => (
              <Reveal key={dept.slug} delay={idx * 0.04}>
                <div className="h-full rounded-2xl bg-white border border-[#0B0F26]/10 p-6 flex flex-col justify-between">
                  <div>
                    <div className="font-mono-tabular text-xs font-semibold text-[#5F37D7] mb-2">
                      {dept.index} · {dept.title}
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#0B0F26] mb-2">
                      {dept.tagline}
                    </h3>
                    <p className="text-sm text-[#525B7A] mb-4">{dept.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/departments/${dept.slug}`)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5F37D7] hover:text-[#447FE7] cursor-pointer"
                  >
                    Department Blueprint
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Our Innovation Journey */}
      <section id="journey" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold text-[#5F37D7] mb-2">How Ideas Evolve</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0B0F26] mb-10">
              Our Innovation Journey
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: 'Stage 01',
                title: 'Discovery & Problem Framing',
                desc: 'Understanding operational friction, data readiness, and human workflow needs.',
              },
              {
                step: 'Stage 02',
                title: 'R&D & Rapid Prototyping',
                desc: 'Testing AI models, sensor architectures, or UI prototypes in focused lab sprints.',
              },
              {
                step: 'Stage 03',
                title: 'Full-Stack Engineering',
                desc: 'Building secure, scalable software, mobile, or robotic systems ready for daily use.',
              },
              {
                step: 'Stage 04',
                title: 'Deployment & Evolution',
                desc: 'Continuous monitoring, refinement, and collaborative scaling alongside client teams.',
              },
            ].map((stage, i) => (
              <Reveal key={stage.step} delay={i * 0.06}>
                <div className="h-full rounded-2xl bg-[#F7F8FC] border border-[#0B0F26]/10 p-6">
                  <div className="font-mono-tabular text-xs font-semibold text-[#447FE7] mb-3">
                    {stage.step}
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#0B0F26] mb-2">
                    {stage.title}
                  </h3>
                  <p className="text-sm text-[#525B7A] leading-relaxed">{stage.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Project Categories & 6. Featured Projects */}
      <section className="py-20 bg-[#F7F8FC] border-y border-[#0B0F26]/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-xs font-semibold text-[#5F37D7] mb-2">
                Project Categories &amp; Featured Projects
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0B0F26]">
                Showcase &amp; Approved Project Slots
              </h2>
            </div>
            <p className="text-xs text-[#525B7A] max-w-md">
              Where specific client project details await public disclosure, clearly marked
              editable showcase slots are displayed instead of fabricated case studies.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 mb-10">
            {PORTFOLIO_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-[#5F37D7] to-[#447FE7] text-white'
                    : 'bg-white text-[#525B7A] border border-[#0B0F26]/10 hover:text-[#0B0F26]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="rounded-2xl bg-white border border-[#0B0F26]/10 overflow-hidden flex flex-col"
              >
                <div className="h-52 overflow-hidden bg-[#0B0F26]">
                  <SmartImage
                    src={project.image}
                    alt={project.title}
                    fallbackTitle={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-medium text-[#5F37D7] mb-2">
                      {project.category} · {project.statusNote}
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#0B0F26] mb-2">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[#525B7A] leading-relaxed mb-5">
                      {project.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/departments/${project.departmentSlug}`)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B0F26] hover:text-[#5F37D7] cursor-pointer"
                  >
                    Explore Related Department
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Technology Stack */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold text-[#5F37D7] mb-2">Engineering Foundations</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0B0F26] mb-10">
              Technology Stack
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'AI & Data Intelligence',
                items: ['Python & PyTorch', 'Generative & Agentic Pipelines', 'Computer Vision & OpenCV', 'Vector Retrieval & Analytics'],
              },
              {
                title: 'Web & Enterprise Software',
                items: ['TypeScript & React', 'Node.js & Express APIs', 'Tailwind Design Systems', 'Relational & Cloud Databases'],
              },
              {
                title: 'Mobile & Cross-Platform',
                items: ['iOS & Android Native', 'Cross-Platform Frameworks', 'Offline-First Sync', 'AI Edge Inference'],
              },
              {
                title: 'Robotics, Drones & CAD',
                items: ['ROS & Kinematic Control', 'Embedded Firmware & Sensors', 'Autonomous UAV Flight Stacks', '3D CAD & Rapid Prototyping'],
              },
            ].map((stack) => (
              <div
                key={stack.title}
                className="rounded-2xl bg-[#F7F8FC] border border-[#0B0F26]/10 p-6"
              >
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#5F37D7] to-[#447FE7] text-white flex items-center justify-center mb-4">
                  <Layers className="w-4 h-4" />
                </div>
                <h3 className="font-display font-bold text-base text-[#0B0F26] mb-3">
                  {stack.title}
                </h3>
                <ul className="space-y-2 text-xs text-[#525B7A]">
                  {stack.items.map((tech) => (
                    <li key={tech} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#447FE7] shrink-0" />
                      <span>{tech}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Future Product Portfolio */}
      <section className="py-20 bg-[#F7F8FC] border-y border-[#0B0F26]/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold text-[#5F37D7] mb-2">Product Roadmap</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0B0F26] mb-10">
              Future Product Portfolio
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRODUCTS.map((product) => (
              <div
                key={product.slug}
                className="rounded-2xl bg-white border border-[#0B0F26]/10 p-5 flex flex-col justify-between"
              >
                <div>
                  <ProductDashboardMockup product={product} compact />
                  <div className="mt-4 flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#5F37D7]">{product.status}</span>
                    <span className="text-[#525B7A] truncate ml-2">{product.category}</span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#0B0F26] mt-1 mb-2">
                    {product.name}
                  </h3>
                  <p className="text-sm text-[#525B7A] mb-5">{product.shortDescription}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(`/products/${product.slug}`)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#5F37D7] hover:text-[#447FE7] cursor-pointer"
                >
                  Explore Product
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Collaboration Opportunities & 10. Contact CTA */}
      <section className="py-20 bg-[#080B1A] text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-[#447FE7] mb-2">
              Collaboration Opportunities
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mb-4">
              Co-Create Your Next Intelligent Platform With MindLyft AI
            </h2>
            <p className="text-base text-white/75 leading-relaxed">
              We partner with enterprises, emerging ventures, and research institutions on custom AI
              systems, software platforms, robotics integration, and early product pilots.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-4">
            <button
              type="button"
              onClick={() => onOpenCollab('Portfolio Partnership')}
              className="px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#5F37D7] to-[#447FE7] hover:brightness-110 transition-all cursor-pointer"
            >
              Start a Project
            </button>
            <button
              type="button"
              onClick={() => onOpenCollab('General Contact')}
              className="px-6 py-3.5 rounded-xl text-sm font-semibold text-white border border-white/25 hover:bg-white/10 transition-all cursor-pointer"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
