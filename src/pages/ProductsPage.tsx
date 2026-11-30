import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, CheckCircle2, Layers, Sparkles } from 'lucide-react';
import {
  DirectionalGlide,
  PerspectiveFlipCard,
  VerticalAIArchitectureStack,
} from '../components/EurekaAnimations';
import {
  KineticHeadline,
  Reveal,
  SpotlightCard,
} from '../components/MotionPrimitives';
import { ProductDashboardMockup } from '../components/ProductDashboardMockup';
import { PRODUCTS } from '../data/mindlyftData';

interface ProductsPageProps {
  onNavigate: (path: string) => void;
  onOpenCollab: (topic?: string) => void;
}

export function ProductsPage({ onNavigate, onOpenCollab }: ProductsPageProps) {
  const prefersReduced = useReducedMotion();
  const [selectedSlug, setSelectedSlug] = useState<string>('all');

  const visibleProducts =
    selectedSlug === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((prod) => prod.slug === selectedSlug);

  return (
    <div className="bg-white text-[#0B0F26] pt-24">
      {/* Header */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-[#F7F8FC] to-white border-b border-[#0B0F26]/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#5F37D7] mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>MindLyft AI Product Suite</span>
            </div>
            <KineticHeadline
              as="h1"
              text="Intelligent Products."
              highlightText="Smarter Businesses."
              darkSurface={false}
              className="font-display font-extrabold text-4xl sm:text-5xl leading-[1.08] tracking-tight text-[#0B0F26] max-w-3xl mb-5"
            />
            <p className="text-lg text-[#525B7A] max-w-3xl leading-relaxed">
              Explore MindLyft AI&apos;s ecosystem of intelligent business platforms—built to unify
              communication, people operations, customer pipelines, enterprise resources,
              departmental telemetry, and revenue intelligence.
            </p>
          </Reveal>

          {/* Animated Pill Switcher */}
          <div className="flex flex-wrap gap-2 mt-10" role="tablist" aria-label="Filter products">
            <button
              type="button"
              role="tab"
              aria-selected={selectedSlug === 'all'}
              onClick={() => setSelectedSlug('all')}
              className={`relative px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                selectedSlug === 'all'
                  ? 'text-white'
                  : 'bg-white text-[#525B7A] border border-[#0B0F26]/10 hover:text-[#0B0F26]'
              }`}
            >
              {selectedSlug === 'all' && (
                <motion.span
                  layoutId="productsFilterTabBg"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#5F37D7] to-[#447FE7] z-0"
                />
              )}
              <span className="relative z-10">All Products ({PRODUCTS.length})</span>
            </button>
            {PRODUCTS.map((prod) => {
              const active = selectedSlug === prod.slug;
              const shortLabel =
                prod.name === 'DEPARTMENT MONITORING SYSTEM'
                  ? 'Department Monitoring'
                  : prod.name === 'SALES TRACKER'
                    ? 'Sales Tracker'
                    : prod.name;
              return (
                <button
                  key={prod.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedSlug(prod.slug)}
                  className={`relative px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'text-white'
                      : 'bg-white text-[#525B7A] border border-[#0B0F26]/10 hover:text-[#0B0F26]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="productsFilterTabBg"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#5F37D7] to-[#447FE7] z-0"
                    />
                  )}
                  <span className="relative z-10">{shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* All Products Grid with 3D Perspective Tilt & Morph */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            <AnimatePresence mode="popLayout">
              {visibleProducts.map((prod, idx) => (
                <motion.div
                  key={prod.slug}
                  layout
                  initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReduced ? undefined : { opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                >
                  <PerspectiveFlipCard
                    delay={idx * 0.04}
                    tiltDirection={idx % 2 === 0 ? 'left' : 'right'}
                    className="h-full"
                  >
                    <SpotlightCard className="group h-full rounded-2xl bg-[#F7F8FC] border border-[#0B0F26]/10 p-5 transition-all duration-300 hover:bg-white hover:border-[#447FE7]/50 hover:shadow-xl">
                      <div>
                        <ProductDashboardMockup product={prod} compact />

                        <div className="mt-5">
                          <div className="flex items-center justify-between gap-2 text-xs mb-2">
                            <span className="text-[#525B7A] truncate">{prod.category}</span>
                            <span className="font-semibold text-[#5F37D7] whitespace-nowrap shrink-0">
                              {prod.status}
                            </span>
                          </div>

                          <h2 className="font-display font-bold text-xl text-[#0B0F26] mb-2">
                            {prod.name}
                          </h2>
                          <p className="text-sm text-[#525B7A] leading-relaxed mb-5">
                            {prod.shortDescription}
                          </p>

                          <div className="pt-4 border-t border-[#0B0F26]/8 mb-6">
                            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5F37D7] mb-2.5">
                              <Layers className="w-3.5 h-3.5" />
                              <span>Core Modules</span>
                            </div>
                            <ul className="space-y-1.5 text-xs text-[#525B7A]">
                              {prod.modules.slice(0, 3).map((mod) => (
                                <li key={mod} className="flex items-start gap-2">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-[#447FE7] shrink-0 mt-0.5" />
                                  <span>{mod}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col gap-2.5">
                        <button
                          type="button"
                          onClick={() => onNavigate(`/products/${prod.slug}`)}
                          className="btn-shimmer inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#5F37D7] to-[#447FE7] hover:brightness-105 transition-all cursor-pointer"
                        >
                          Explore Product
                          <ArrowRight className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenCollab(`Early Access: ${prod.name}`)}
                          className="w-full py-2 px-4 rounded-xl text-xs font-semibold text-[#0B0F26] border border-[#0B0F26]/12 bg-white hover:border-[#5F37D7] hover:text-[#5F37D7] transition-all cursor-pointer"
                        >
                          Request Early Access
                        </button>
                      </div>
                    </SpotlightCard>
                  </PerspectiveFlipCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Interactive Vertical Platform Architecture Stack */}
      <section className="py-20 bg-[#F7F8FC] border-t border-[#0B0F26]/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <DirectionalGlide from="bottom" className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-semibold text-[#5F37D7] mb-2">
                Unified Product Architecture
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0B0F26]">
                One Governed Intelligence Stack Across Every Product
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onOpenCollab('Product Suite Demo & Early Access')}
              className="btn-shimmer inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#5F37D7] to-[#447FE7] shadow-lg shadow-[#5F37D7]/25 hover:brightness-105 transition-all whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-center"
            >
              Schedule Product Walkthrough
              <ArrowRight className="w-4 h-4" />
            </button>
          </DirectionalGlide>

          <VerticalAIArchitectureStack onExplore={() => onNavigate('/services')} />
        </div>
      </section>
    </div>
  );
}
