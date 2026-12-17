import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { siteConfig } from '../data/siteConfig';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/courses', label: 'Courses' },
  { to: '/why-jda', label: 'Why Choose JDA' },
  { to: '/contact', label: 'Contact' },
  { to: '/admin', label: 'Admin' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevTouchAction = document.body.style.touchAction;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    document.body.style.touchAction = 'none';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.touchAction = prevTouchAction;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        style={{ paddingTop: 'env(safe-area-inset-top)' }}
        className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ease-out ${
          scrolled || mobileOpen
            ? 'bg-[#08090C]/88 backdrop-blur-xl border-b border-white/[0.09] shadow-[0_8px_32px_rgba(0,0,0,0.42)]'
            : 'bg-[#0B0D12]/62 backdrop-blur-md border-b border-white/[0.06]'
        }`}
      >
        {/* Restrained Orange Ambient Accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className="absolute -top-14 left-1/2 -translate-x-1/2 w-[520px] h-24 rounded-full opacity-55"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(255,138,0,0.12) 0%, transparent 72%)',
            }}
          />
          <div
            className="absolute bottom-0 inset-x-0 h-px opacity-80"
            style={{
              background:
                'linear-gradient(90deg, transparent 15%, rgba(255,138,0,0.28) 50%, transparent 85%)',
            }}
          />
        </div>

        <div
          className={`relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 lg:gap-8 transition-[height] duration-300 ease-out ${
            scrolled ? 'h-[58px] lg:h-[64px]' : 'h-[66px] lg:h-[78px]'
          }`}
        >
          {/* Left: Official JDA Symbol + Balanced Brand Name */}
          <Link
            to="/"
            className="group relative inline-flex items-center rounded-lg py-1 shrink-0 min-w-0 focus-visible:outline-2 focus-visible:outline-[#FF8A00]"
            aria-label="Jangalmahal Digital Academy Home"
          >
            <BrandLogo variant="dark" compact condensed={scrolled} />
          </Link>

          {/* Center: Clean Navigation with Thin Animated Orange Underline */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-8"
          >
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `group relative py-2 text-[13.5px] xl:text-[14px] font-medium tracking-[0.01em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive ? (
                      <motion.span
                        layoutId="jda-active-underline"
                        aria-hidden="true"
                        transition={
                          prefersReduced
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 420, damping: 34 }
                        }
                        className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] rounded-full bg-[#FF8A00]"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] rounded-full bg-[#FF8A00]/75 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-250 ease-out"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right: Refined Orange CTA + Polished Mobile Menu Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              to="/contact"
              className={`hidden sm:inline-flex group items-center justify-center gap-2 text-[12px] font-semibold tracking-[0.07em] uppercase text-[#08090C] bg-[#FF8A00] hover:bg-[#FF9A1F] rounded-[10px] transition-all duration-200 shadow-[0_2px_14px_rgba(255,138,0,0.22)] hover:shadow-[0_4px_22px_rgba(255,138,0,0.42)] whitespace-nowrap shrink-0 ${
                scrolled ? 'px-4 py-2' : 'px-5 py-2.5'
              }`}
            >
              <span>Enquire Now</span>
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-fullscreen-nav"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden relative inline-flex items-center justify-center w-10 h-10 rounded-[10px] bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.12] text-white transition-colors duration-200 cursor-pointer shrink-0"
            >
              <span className="sr-only">{mobileOpen ? 'Close menu' : 'Open menu'}</span>
              <span className="w-[18px] h-[14px] relative flex flex-col justify-between items-end">
                <span
                  className={`block h-[1.5px] rounded-full transition-all duration-250 origin-center ${
                    mobileOpen
                      ? 'w-[18px] translate-y-[6.25px] rotate-45 bg-[#FF8A00]'
                      : 'w-[18px] bg-white'
                  }`}
                />
                <span
                  className={`block h-[1.5px] rounded-full transition-all duration-200 ${
                    mobileOpen ? 'w-0 opacity-0 bg-[#FF8A00]' : 'w-3 bg-[#FF8A00]'
                  }`}
                />
                <span
                  className={`block h-[1.5px] rounded-full transition-all duration-250 origin-center ${
                    mobileOpen
                      ? 'w-[18px] -translate-y-[6.25px] -rotate-45 bg-[#FF8A00]'
                      : 'w-[18px] bg-white'
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Polished Mobile Navigation Panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-fullscreen-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Menu"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            style={{
              paddingTop: 'calc(4.75rem + env(safe-area-inset-top))',
              paddingBottom: 'calc(1.5rem + env(safe-area-inset-bottom))',
            }}
            className="fixed inset-0 z-40 lg:hidden bg-[#0A0C10]/98 backdrop-blur-2xl text-white overflow-y-auto overflow-x-hidden flex flex-col justify-between px-6"
          >
            {/* Subtle Ambient Top Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none fixed top-0 right-0 w-64 h-64 rounded-full opacity-30"
              style={{
                background:
                  'radial-gradient(circle, rgba(255,138,0,0.28) 0%, transparent 72%)',
              }}
            />

            <nav aria-label="Mobile Primary Links" className="relative z-10 flex flex-col mt-2">
              {navLinks.map((item, idx) => (
                <motion.div
                  key={item.to}
                  initial={prefersReduced ? false : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25, delay: prefersReduced ? 0 : idx * 0.04 }}
                  className="border-b border-white/[0.08]"
                >
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `group relative flex items-center justify-between py-4 text-[20px] font-semibold tracking-tight transition-colors ${
                        isActive ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span className="flex items-center gap-3">
                          <span
                            aria-hidden="true"
                            className={`h-[2px] rounded-full transition-all duration-200 ${
                              isActive ? 'w-5 bg-[#FF8A00]' : 'w-0 bg-transparent'
                            }`}
                          />
                          <span>{item.label}</span>
                        </span>
                        <span
                          className={`text-xs font-medium tabular-nums ${
                            isActive ? 'text-[#FF8A00]' : 'text-white/30'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                      </>
                    )}
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            {/* Mobile Contact Quick Strip & Enquire Now CTA */}
            <div className="relative z-10 pt-6 space-y-4">
              <div className="rounded-xl bg-white/[0.03] border border-white/[0.08] p-4 space-y-2.5 text-xs text-[#A1A1AA]">
                <a
                  href={siteConfig.contact.phoneHref}
                  className="flex items-center gap-2.5 text-white font-medium hover:text-[#FF8A00] transition-colors py-0.5"
                >
                  <Phone className="w-3.5 h-3.5 text-[#FF8A00] shrink-0" aria-hidden="true" />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </a>
                <a
                  href={siteConfig.contact.emailHref}
                  className="flex items-center gap-2.5 hover:text-white transition-colors py-0.5 break-all"
                >
                  <Mail className="w-3.5 h-3.5 text-[#FF8A00] shrink-0" aria-hidden="true" />
                  <span>{siteConfig.contact.emailDisplay}</span>
                </a>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-3.5 h-3.5 text-[#FF8A00] shrink-0" aria-hidden="true" />
                  <span>Open Daily: {siteConfig.contact.officeHours}</span>
                </div>
                <a
                  href={siteConfig.contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 hover:text-white transition-colors pt-0.5"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#FF8A00] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{siteConfig.contact.addressShort}</span>
                </a>
              </div>

              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="w-full min-h-[50px] inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[13px] font-semibold tracking-[0.07em] uppercase text-[#08090C] bg-[#FF8A00] hover:bg-[#FF9A1F] rounded-[10px] transition-all duration-200 shadow-[0_4px_22px_rgba(255,138,0,0.3)]"
              >
                <span>Enquire Now</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
