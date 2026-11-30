import { DirectionalGlide } from './EurekaAnimations';
import { DEPARTMENTS, PRODUCTS } from '../data/mindlyftData';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#080B1A] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-10 pb-12 border-b border-white/10">
          {/* Brand Summary */}
          <DirectionalGlide from="bottom" delay={0} className="lg:col-span-1 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="flex items-center gap-2.5 text-left cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#5F37D7] to-[#447FE7] flex items-center justify-center"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M12 3v6m0 6v6M4.2 7.5l5.2 3m5.2 3l5.2 3M19.8 7.5l-5.2 3m-5.2 3l-5.2 3" strokeLinecap="round" />
                  <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
                </svg>
              </span>
              <span className="font-display font-bold text-lg tracking-tight text-white">
                MindLyft AI
              </span>
            </button>
            <p className="text-xs leading-relaxed text-white/65">
              Purpose-driven Artificial Intelligence, Robotics, Drones, R&amp;D, and enterprise technology engineering.
            </p>
            <p className="text-xs text-white/50">solutions@mindlyftai.com · Pimpri-Chinchwad, Pune</p>
          </DirectionalGlide>

          {/* Column 1: COMPANY */}
          <DirectionalGlide from="bottom" delay={0.05}>
            <h3 className="text-xs font-semibold tracking-wider text-white/90 mb-4">Company</h3>
            <ul className="space-y-2.5 text-sm text-white/65">
              <li>
                <button type="button" onClick={() => onNavigate('/portfolio#about')} className="hover:text-white transition-colors cursor-pointer">
                  About Us
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('/portfolio#journey')} className="hover:text-white transition-colors cursor-pointer">
                  Our Journey
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('/portfolio')} className="hover:text-white transition-colors cursor-pointer">
                  Portfolio
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('/team')} className="hover:text-white transition-colors cursor-pointer">
                  Team
                </button>
              </li>
            </ul>
          </DirectionalGlide>

          {/* Column 2: EXPLORE */}
          <DirectionalGlide from="bottom" delay={0.1}>
            <h3 className="text-xs font-semibold tracking-wider text-white/90 mb-4">Explore</h3>
            <ul className="space-y-2.5 text-sm text-white/65">
              {DEPARTMENTS.map((dept) => (
                <li key={dept.slug}>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/departments/${dept.slug}`)}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {dept.title}
                  </button>
                </li>
              ))}
            </ul>
          </DirectionalGlide>

          {/* Column 3: PRODUCTS */}
          <DirectionalGlide from="bottom" delay={0.15}>
            <h3 className="text-xs font-semibold tracking-wider text-white/90 mb-4">Products</h3>
            <ul className="space-y-2.5 text-sm text-white/65">
              {PRODUCTS.map((prod) => (
                <li key={prod.slug}>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/products/${prod.slug}`)}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {prod.name === 'DEPARTMENT MONITORING SYSTEM'
                      ? 'Department Monitoring'
                      : prod.name === 'SALES TRACKER'
                        ? 'Sales Tracker'
                        : prod.name}
                  </button>
                </li>
              ))}
            </ul>
          </DirectionalGlide>

          {/* Column 4: CONNECT WITH US */}
          <DirectionalGlide from="bottom" delay={0.2}>
            <h3 className="text-xs font-semibold tracking-wider text-white/90 mb-4">Connect With Us</h3>
            <ul className="space-y-2.5 text-sm text-white/65">
              <li>
                <a
                  href="https://www.linkedin.com/company/mindlyft-ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <svg className="w-4 h-4 text-[#447FE7]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/mindlyftai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <svg className="w-4 h-4 text-[#5F37D7]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                  </svg>
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/mindlyftai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <svg className="w-4 h-4 text-[#447FE7]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
                  </svg>
                  Facebook
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/@mindlyftai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <svg className="w-4 h-4 text-[#5F37D7]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M10 15l5.19-3L10 9v6m11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.33.22-2.65.28-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83.25-.9.83-1.48 1.73-1.73.47-.13 1.33-.22 2.65-.28 1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44.9.25 1.48.83 1.73 1.73z" />
                  </svg>
                  YouTube
                </a>
              </li>
            </ul>
          </DirectionalGlide>

          {/* Column 5: LEGAL */}
          <DirectionalGlide from="bottom" delay={0.25}>
            <h3 className="text-xs font-semibold tracking-wider text-white/90 mb-4">Legal</h3>
            <ul className="space-y-2.5 text-sm text-white/65">
              <li>
                <button type="button" onClick={() => onNavigate('/privacy')} className="hover:text-white transition-colors cursor-pointer">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('/terms')} className="hover:text-white transition-colors cursor-pointer">
                  Terms &amp; Conditions
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('/cookies')} className="hover:text-white transition-colors cursor-pointer">
                  Cookie Policy
                </button>
              </li>
            </ul>
          </DirectionalGlide>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <span>© 2026 MindLyft AI. All Rights Reserved.</span>
          <span>Artificial Intelligence · Robotics · Drones · R&amp;D · Enterprise Platforms</span>
        </div>
      </div>
    </footer>
  );
}
