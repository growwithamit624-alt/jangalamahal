import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { MagneticWrapper } from './MotionPrimitives';
import { siteConfig } from '../data/siteConfig';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/courses', label: 'Courses' },
  { to: '/why-jda', label: 'Why Choose JDA' },
  { to: '/contact', label: 'Contact' },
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
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    const prevTouchAction = document.body.style.touchAction;
    document.body.style.overflow = 'hidden';
    document.body.style.touchAction = 'none';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.touchAction = prevTouchAction;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        style={{ paddingTop: 'env(safe-area-inset-top)' }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled || mobileOpen
            ? 'bg-[#08090C]/88 backdrop-blur-xl border-b border-white/[0.12] shadow-[0_12px_40px_rgba(0,0,0,0.5)]'
            : 'bg-gradient-to-b from-[#08090C]/75 via-[#08090C]/35 to-transparent backdrop-blur-[6px] border-b border-white/[0.07]'
        }`}
      >
        {/* Subtle Moving Ambient Light Effect in Header Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className="animate-jda-header-beam absolute top-0 left-0 w-1/3 h-full"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255,138,0,0.09) 50%, transparent 100%)',
            }}
          />
          <div
            className="animate-jda-header-beam absolute bottom-0 left-0 w-1/4 h-[1px]"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255,138,0,0.75) 50%, transparent 100%)',
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[78px] flex items-center justify-between gap-4 lg:gap-8">
          {/* Left: Logo with Sophisticated Entrance & Subtle Orange Glow Hover */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="shrink-0"
          >
            <Link
              to="/"
              className="group relative inline-flex items-center rounded-lg py-1 focus-visible:outline-2 focus-visible:outline-[#FF8A00]"
              aria-label="Jangalmahal Digital Academy Home"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background:
                    'radial-gradient(circle at 20% 50%, rgba(255,138,0,0.18), transparent 72%)',
                }}
              />
              <span className="relative z-10">
                <BrandLogo variant="dark" compact />
              </span>
            </Link>
          </motion.div>

          {/* Center: Clean 5-Link Navigation with Animated Underline & Active Ambient Glow */}
          <motion.nav
            initial={prefersReduced ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1 xl:gap-2"
          >
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative px-3.5 xl:px-4 py-2 text-[14px] font-medium whitespace-nowrap shrink-0 rounded-lg group transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {/* Subtle Active Orange Ambient Aura */}
                    {isActive && (
                      <motion.span
                        layoutId="jda-nav-active-aura"
                        aria-hidden="true"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="pointer-events-none absolute inset-0 rounded-lg bg-[#FF8A00]/[0.09] border border-[#FF8A00]/25"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                    {/* Animated Orange Hover / Active Underline */}
                    <span
                      aria-hidden="true"
                      className={`absolute left-3.5 right-3.5 bottom-1 h-[2px] rounded-full bg-gradient-to-r from-[#FF8A00] via-[#FFB347] to-[#FF8A00] origin-left transition-transform duration-250 ease-out ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </motion.nav>

          {/* Right: Luminous Light-Sweep Orange CTA + Mobile Animated Hamburger */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-2.5 shrink-0"
          >
            <div className="hidden sm:block">
              <MagneticWrapper strength={0.16}>
                <Link
                  to="/contact"
                  className="group relative overflow-hidden inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-[0.08em] uppercase text-[#08090C] bg-[#FF8A00] hover:bg-[#FFA02E] rounded-lg transition-all duration-250 shadow-[0_0_18px_rgba(255,138,0,0.28)] hover:shadow-[0_0_28px_rgba(255,138,0,0.55)] whitespace-nowrap shrink-0"
                >
                  {/* Subtle Light Sweep Sheen */}
                  <span
                    aria-hidden="true"
                    className="animate-jda-cta-sweep pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/45 to-transparent"
                  />
                  <span className="relative z-10">Enquire Now</span>
                  <ArrowRight
                    className="relative z-10 w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </MagneticWrapper>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-fullscreen-nav"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden relative inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white transition-colors cursor-pointer shrink-0"
            >
              <span className="sr-only">{mobileOpen ? 'Close menu' : 'Open menu'}</span>
              <span className="w-5 h-4 relative flex flex-col justify-between items-end">
                <span
                  className={`block h-[2px] rounded-full transition-all duration-250 origin-center ${
                    mobileOpen
                      ? 'w-5 translate-y-[7px] rotate-45 bg-[#FF8A00]'
                      : 'w-5 bg-white'
                  }`}
                />
                <span
                  className={`block h-[2px] rounded-full transition-all duration-200 ${
                    mobileOpen ? 'w-0 opacity-0 bg-[#FF8A00]' : 'w-3.5 bg-[#FF8A00]'
                  }`}
                />
                <span
                  className={`block h-[2px] rounded-full transition-all duration-250 origin-center ${
                    mobileOpen
                      ? 'w-5 -translate-y-[7px] -rotate-45 bg-[#FF8A00]'
                      : 'w-5 bg-white'
                  }`}
                />
              </span>
            </button>
          </motion.div>
        </div>
      </header>

      {/* Full-Screen Dark Charcoal Mobile Navigation Panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-fullscreen-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Menu"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            style={{
              paddingTop: 'calc(5rem + env(safe-area-inset-top))',
              paddingBottom: 'calc(1.75rem + env(safe-area-inset-bottom))',
            }}
            className="fixed inset-0 z-40 lg:hidden bg-gradient-to-b from-[#111318] via-[#0B0D12] to-[#08090C] text-white overflow-y-auto flex flex-col justify-between px-6"
          >
            {/* Subtle Orange Ambient Lighting */}
            <div
              aria-hidden="true"
              className="pointer-events-none fixed top-0 right-0 w-72 h-72 rounded-full opacity-35"
              style={{
                background:
                  'radial-gradient(circle, rgba(255,138,0,0.34) 0%, transparent 72%)',
              }}
            />

            <nav aria-label="Mobile Primary Links" className="relative z-10 flex flex-col mt-2">
              {navLinks.map((item, idx) => (
                <motion.div
                  key={item.to}
                  initial={prefersReduced ? false : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.28, delay: prefersReduced ? 0 : idx * 0.045 }}
                  className="border-b border-white/[0.08]"
                >
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between py-4 text-[22px] font-semibold tracking-tight transition-colors ${
                        isActive ? 'text-[#FF8A00]' : 'text-white/95 hover:text-white'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span>{item.label}</span>
                        <span
                          className={`text-xs font-semibold tabular-nums ${
                            isActive ? 'text-[#FF8A00]' : 'text-[#A1A1AA]/55'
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

            {/* Mobile Contact Quick Strip & Enquire CTA */}
            <div className="relative z-10 pt-7 space-y-5">
              <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 space-y-2.5 text-xs text-[#A1A1AA]">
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
                className="relative overflow-hidden w-full inline-flex items-center justify-center gap-2 px-6 py-4 text-sm font-semibold tracking-[0.06em] uppercase text-[#08090C] bg-[#FF8A00] hover:bg-[#FFA02E] rounded-xl transition-colors shadow-[0_0_24px_rgba(255,138,0,0.32)]"
              >
                <span
                  aria-hidden="true"
                  className="animate-jda-cta-sweep pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                />
                <span className="relative z-10">ENQUIRE NOW</span>
                <ArrowRight className="relative z-10 w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
