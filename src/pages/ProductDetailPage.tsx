import { ArrowLeft, ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import {
  CascadeWaveItem,
  DirectionalGlide,
  PerspectiveFlipCard,
} from '../components/EurekaAnimations';
import { ProductDashboardMockup } from '../components/ProductDashboardMockup';
import { PRODUCTS } from '../data/mindlyftData';

interface ProductDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
  onOpenCollab: (topic?: string) => void;
}

export function ProductDetailPage({
  slug,
  onNavigate,
  onOpenCollab,
}: ProductDetailPageProps) {
  const product = PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];
  const otherProducts = PRODUCTS.filter((p) => p.slug !== product.slug);

  return (
    <div className="bg-white text-[#0B0F26] pt-24 overflow-hidden">
      <section className="py-14 sm:py-20 bg-gradient-to-b from-[#F7F8FC] to-white border-b border-[#0B0F26]/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <button
            type="button"
            onClick={() => onNavigate('/products')}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#5F37D7] hover:text-[#447FE7] mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Products
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <DirectionalGlide from="left" className="lg:col-span-6">
              <div className="text-xs font-semibold text-[#5F37D7] mb-2">
                {product.category} · {product.status}
              </div>
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-[#0B0F26] mb-5">
                {product.name}
              </h1>
              <p className="text-base sm:text-lg text-[#525B7A] leading-relaxed mb-8">
                {product.longDescription}
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenCollab(`Early Access: ${product.name}`)}
                  className="btn-shimmer inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#5F37D7] to-[#447FE7] hover:brightness-105 cursor-pointer"
                >
                  Request Early Access Updates
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/portfolio')}
                  className="px-5 py-3.5 rounded-xl text-sm font-semibold text-[#0B0F26] border border-[#0B0F26]/15 hover:border-[#5F37D7] cursor-pointer"
                >
                  View Portfolio
                </button>
              </div>
            </DirectionalGlide>

            <DirectionalGlide from="right" delay={0.1} className="lg:col-span-6">
              <ProductDashboardMockup product={product} />
            </DirectionalGlide>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <PerspectiveFlipCard tiltDirection="left">
            <div className="h-full rounded-2xl bg-[#F7F8FC] border border-[#0B0F26]/10 p-8 hover:border-[#5F37D7]/40 hover:bg-white hover:shadow-lg transition-all">
              <div className="flex items-center gap-2.5 mb-5">
                <Layers className="w-5 h-5 text-[#5F37D7]" />
                <h2 className="font-display font-bold text-xl text-[#0B0F26]">
                  Planned Core Modules
                </h2>
              </div>
              <ul className="space-y-3 text-sm text-[#525B7A]">
                {product.modules.map((mod) => (
                  <li key={mod} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#447FE7] shrink-0 mt-0.5" />
                    <span>{mod}</span>
                  </li>
                ))}
              </ul>
            </div>
          </PerspectiveFlipCard>

          <PerspectiveFlipCard tiltDirection="right" delay={0.1}>
            <div className="h-full rounded-2xl bg-[#F7F8FC] border border-[#0B0F26]/10 p-8 hover:border-[#447FE7]/40 hover:bg-white hover:shadow-lg transition-all">
              <h2 className="font-display font-bold text-xl text-[#0B0F26] mb-5">
                Designed For
              </h2>
              <ul className="space-y-3 text-sm text-[#525B7A] mb-6">
                {product.targetUsers.map((user) => (
                  <li key={user} className="flex items-start gap-2.5">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#5F37D7] shrink-0" />
                    <span>{user}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t border-[#0B0F26]/10 text-xs text-[#525B7A]">
                Release Status: <strong className="text-[#5F37D7]">{product.status}</strong> — All
                products remain labelled Coming Soon until official public launch.
              </div>
            </div>
          </PerspectiveFlipCard>
        </div>
      </section>

      <section className="py-16 bg-[#F7F8FC] border-t border-[#0B0F26]/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <h2 className="font-display font-bold text-2xl text-[#0B0F26] mb-6">
            More MindLyft AI Products
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {otherProducts.map((p, idx) => (
              <CascadeWaveItem key={p.slug} index={idx}>
                <button
                  type="button"
                  onClick={() => onNavigate(`/products/${p.slug}`)}
                  className="w-full h-full text-left rounded-xl bg-white border border-[#0B0F26]/10 p-4 hover:border-[#447FE7]/50 hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="text-[11px] font-semibold text-[#5F37D7]">{p.status}</div>
                  <div className="font-display font-bold text-sm text-[#0B0F26] mt-1">
                    {p.name}
                  </div>
                </button>
              </CascadeWaveItem>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
