import { useEffect, useRef, useState } from 'react';
import { ChevronDown, LogOut, Menu, User as UserIcon, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { DEPARTMENTS } from '../data/mindlyftData';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  hasDarkHero: boolean;
}

export function Navbar({ currentPath, onNavigate, hasDarkHero }: NavbarProps) {
  const { isAuthenticated, user, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const isTransparent = hasDarkHero && !scrolled && !mobileOpen;

  const go = (path: string) => {
    setServicesOpen(false);
    setMobileOpen(false);
    onNavigate(path);
  };

  const navLinkClass = (active: boolean) =>
    `relative text-sm font-medium whitespace-nowrap shrink-0 transition-colors py-1 ${
      isTransparent
        ? active
          ? 'text-white font-semibold'
          : 'text-white/80 hover:text-white'
        : active
          ? 'text-[#5F37D7] font-semibold'
          : 'text-[#0B0F26]/75 hover:text-[#0B0F26]'
    }`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isTransparent
          ? 'bg-transparent border-b border-white/10'
          : 'bg-white/92 backdrop-blur-md border-b border-[#0B0F26]/10 shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-[72px] flex items-center justify-between gap-6">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => go('/')}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#447FE7] rounded-md cursor-pointer"
        >
          <span
            aria-hidden="true"
            className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#5F37D7] to-[#447FE7] flex items-center justify-center shadow-sm"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M12 3v6m0 6v6M4.2 7.5l5.2 3m5.2 3l5.2 3M19.8 7.5l-5.2 3m-5.2 3l-5.2 3" strokeLinecap="round" />
              <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
            </svg>
          </span>
          <span
            className={`font-display font-bold text-lg tracking-tight ${
              isTransparent ? 'text-white' : 'text-[#0B0F26]'
            }`}
          >
            MindLyft AI
          </span>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
          <button type="button" onClick={() => go('/')} className={`${navLinkClass(currentPath === '/')} cursor-pointer`}>
            Home
            {currentPath === '/' && (
              <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-gradient-to-r from-[#5F37D7] to-[#447FE7] rounded-full" />
            )}
          </button>

          <button
            type="button"
            onClick={() => go('/portfolio')}
            className={`${navLinkClass(currentPath === '/portfolio')} cursor-pointer`}
          >
            Portfolio
            {currentPath === '/portfolio' && (
              <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-gradient-to-r from-[#5F37D7] to-[#447FE7] rounded-full" />
            )}
          </button>

          {/* Services with Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              aria-expanded={servicesOpen}
              onClick={() => setServicesOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1 cursor-pointer ${navLinkClass(
                currentPath === '/services' || currentPath.startsWith('/departments/')
              )}`}
            >
              Services
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180' : ''
                }`}
              />
              {(currentPath === '/services' || currentPath.startsWith('/departments/')) && (
                <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-gradient-to-r from-[#5F37D7] to-[#447FE7] rounded-full" />
              )}
            </button>

            {servicesOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[440px]">
                <div className="rounded-2xl bg-white border border-[#0B0F26]/10 shadow-xl p-4 text-[#0B0F26]">
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#0B0F26]/8">
                    <div>
                      <div className="text-xs font-semibold text-[#5F37D7]">Capabilities & Labs</div>
                      <div className="text-sm font-bold text-[#0B0F26]">Explore MindLyft AI Services</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => go('/services')}
                      className="text-xs font-semibold text-white bg-gradient-to-r from-[#5F37D7] to-[#447FE7] px-3 py-1.5 rounded-lg hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      All Services
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {DEPARTMENTS.map((dept) => (
                      <button
                        key={dept.slug}
                        type="button"
                        onClick={() => go(`/departments/${dept.slug}`)}
                        className="text-left p-2.5 rounded-xl hover:bg-[#F7F8FC] transition-colors group cursor-pointer"
                      >
                        <div className="text-xs font-semibold text-[#0B0F26] group-hover:text-[#5F37D7] transition-colors">
                          {dept.title}
                        </div>
                        <div className="text-[11px] text-[#525B7A] line-clamp-1 mt-0.5">
                          {dept.tagline}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <button type="button" onClick={() => go('/rd')} className={`${navLinkClass(currentPath === '/rd')} cursor-pointer`}>
            R&amp;D
            {currentPath === '/rd' && (
              <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-gradient-to-r from-[#5F37D7] to-[#447FE7] rounded-full" />
            )}
          </button>

          <button type="button" onClick={() => go('/team')} className={`${navLinkClass(currentPath === '/team')} cursor-pointer`}>
            Team
            {currentPath === '/team' && (
              <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-gradient-to-r from-[#5F37D7] to-[#447FE7] rounded-full" />
            )}
          </button>
        </nav>

        {/* Auth CTA Buttons */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          {isAuthenticated && user ? (
            <>
              <button
                type="button"
                onClick={() => go('/portal')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  isTransparent
                    ? 'bg-white/15 text-white border border-white/25 hover:bg-white/25'
                    : 'bg-[#F7F8FC] text-[#0B0F26] border border-[#0B0F26]/10 hover:border-[#5F37D7]/40'
                }`}
              >
                <UserIcon className="w-4 h-4 text-[#447FE7]" />
                <span className="max-w-[140px] truncate">{user.fullName}</span>
              </button>
              <button
                type="button"
                onClick={async () => {
                  await logout();
                  go('/');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[#5F37D7] to-[#447FE7] hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => go('/login')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  isTransparent
                    ? 'text-white border border-white/30 hover:bg-white/10'
                    : 'text-[#0B0F26] border border-[#0B0F26]/15 hover:border-[#5F37D7] hover:text-[#5F37D7]'
                }`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => go('/register')}
                className="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[#5F37D7] to-[#447FE7] shadow-sm hover:shadow-md hover:brightness-105 transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                Register
              </button>
            </>
          )}
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
          className={`lg:hidden p-2 rounded-lg transition-colors cursor-pointer ${
            isTransparent ? 'text-white hover:bg-white/10' : 'text-[#0B0F26] hover:bg-[#0B0F26]/5'
          }`}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-[#0B0F26]/10 px-5 pb-6 pt-3 shadow-lg">
          <div className="flex flex-col gap-1.5">
            {[
              { label: 'Home', path: '/' },
              { label: 'Portfolio', path: '/portfolio' },
              { label: 'Services', path: '/services' },
              { label: 'R&D', path: '/rd' },
              { label: 'Team', path: '/team' },
            ].map((item) => (
              <button
                key={item.path}
                type="button"
                onClick={() => go(item.path)}
                className={`text-left px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  currentPath === item.path
                    ? 'bg-[#5F37D7]/10 text-[#5F37D7]'
                    : 'text-[#0B0F26] hover:bg-[#F7F8FC]'
                }`}
              >
                {item.label}
              </button>
            ))}

            <div className="pt-2 mt-2 border-t border-[#0B0F26]/8 grid grid-cols-2 gap-2.5">
              {isAuthenticated && user ? (
                <>
                  <button
                    type="button"
                    onClick={() => go('/portal')}
                    className="px-4 py-2.5 rounded-lg text-sm font-semibold border border-[#0B0F26]/15 text-[#0B0F26] text-center cursor-pointer"
                  >
                    Portal
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      await logout();
                      go('/');
                    }}
                    className="px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[#5F37D7] to-[#447FE7] text-center cursor-pointer"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => go('/login')}
                    className="px-4 py-2.5 rounded-lg text-sm font-semibold border border-[#0B0F26]/15 text-[#0B0F26] text-center cursor-pointer"
                  >
                    Login
                  </button>
                  <button
                    type="button"
                    onClick={() => go('/register')}
                    className="px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[#5F37D7] to-[#447FE7] text-center cursor-pointer"
                  >
                    Register
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
