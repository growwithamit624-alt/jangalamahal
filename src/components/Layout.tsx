import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { FloatingUtilities } from './FloatingUtilities';

export function Layout() {
  const { pathname } = useLocation();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#08090C] text-[#111318] overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:bg-[#FF8A00] focus:text-[#08090C] focus:font-semibold focus:rounded-lg"
      >
        Skip to main content
      </a>

      <Navbar />

      <motion.main
        id="main-content"
        key={pathname}
        initial={prefersReduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="flex-1 bg-white"
      >
        <Outlet />
      </motion.main>

      <Footer />
      <FloatingUtilities />
    </div>
  );
}
