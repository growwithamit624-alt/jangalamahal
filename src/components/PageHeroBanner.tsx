import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface PageHeroBannerProps {
  kicker: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  bengaliSlogan?: string;
  topSlot?: React.ReactNode;
  children?: React.ReactNode;
}

/**
 * Cohesive obsidian & subtle orange light page header banner used across all
 * interior pages so the fixed transparent dark Navbar always floats cleanly
 * over high-contrast dark surfaces.
 */
export function PageHeroBanner({
  kicker,
  title,
  subtitle,
  bengaliSlogan,
  topSlot,
  children,
}: PageHeroBannerProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative bg-[#08090C] text-white pt-28 sm:pt-32 lg:pt-36 pb-16 lg:pb-24 overflow-hidden border-b border-white/10">
      {/* Subtle Tech Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-tech-grid opacity-75"
      />
      {/* Ambient Orange Corner Light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] w-[360px] sm:w-[540px] h-[360px] sm:h-[540px] rounded-full opacity-30"
        style={{
          background:
            'radial-gradient(circle, rgba(255,138,0,0.4) 0%, rgba(255,138,0,0.08) 45%, transparent 72%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {topSlot && <div className="mb-6">{topSlot}</div>}

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#FF8A00] mb-4">
            {kicker}
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-[52px] font-bold tracking-tight leading-[1.12] max-w-4xl text-white">
            {title}
          </h1>
          {bengaliSlogan && (
            <p className="font-bengali mt-5 text-lg sm:text-xl text-[#FF8A00] font-medium leading-relaxed max-w-3xl">
              &ldquo;{bengaliSlogan}&rdquo;
            </p>
          )}
          {subtitle && (
            <p className="mt-5 text-[15px] sm:text-base lg:text-lg text-[#A1A1AA] leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}
          {children}
        </motion.div>
      </div>
    </section>
  );
}
