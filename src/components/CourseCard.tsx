import { Link } from 'react-router-dom';
import { ArrowUpRight, Bell, CheckCircle2 } from 'lucide-react';
import type { CourseItem } from '../data/courses';
import { siteConfig } from '../data/siteConfig';
import { CourseIcon } from './CourseIcon';
import { SafeImage } from './SafeImage';

interface CourseCardProps {
  course: CourseItem;
  showOutcomes?: boolean;
}

export function CourseCard({ course, showOutcomes = false }: CourseCardProps) {
  const isComingSoon = course.status === 'coming_soon';
  const isGenerativeAi = course.id === 'advanced-generative-ai';

  if (isComingSoon) {
    return (
      <article className="group relative h-full rounded-2xl p-[1px] overflow-hidden">
        {/* Subtle Animated Orange Border / Glow for Coming Soon */}
        <div
          aria-hidden="true"
          className="animate-jda-coming-soon-glow pointer-events-none absolute inset-0 rounded-2xl"
          style={{
            background:
              'linear-gradient(135deg, rgba(255,138,0,0.85) 0%, rgba(255,138,0,0.18) 45%, rgba(255,138,0,0.65) 100%)',
          }}
        />

        <div className="relative h-full flex flex-col justify-between rounded-[15px] bg-gradient-to-b from-[#111318] via-[#0B0D12] to-[#08090C] p-6 sm:p-7 overflow-hidden">
          {/* Ambient Orange Corner Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full opacity-35"
            style={{
              background: 'radial-gradient(circle, rgba(255,138,0,0.5) 0%, transparent 70%)',
            }}
          />

          <div className="relative z-10">
            <div className="flex items-center justify-between gap-3 mb-5">
              <div className="w-12 h-12 rounded-xl bg-[#FF8A00]/15 border border-[#FF8A00]/45 text-[#FF8A00] flex items-center justify-center shrink-0">
                <CourseIcon name={course.icon} className="w-5 h-5" />
              </div>

              {/* Visually Distinctive COMING SOON Badge */}
              <span className="inline-flex items-center px-3 py-1 rounded-md text-[11px] font-bold tracking-[0.12em] uppercase bg-[#FF8A00] text-[#08090C] shadow-[0_0_16px_rgba(255,138,0,0.4)] whitespace-nowrap">
                COMING SOON
              </span>
            </div>

            <p className="text-xs font-medium text-[#FF8A00] tabular-nums mb-1.5">
              Program {course.number} · {course.categoryLabel}
            </p>

            <h3 className="text-xl sm:text-[22px] font-bold text-white tracking-tight leading-snug">
              {course.title}
            </h3>

            <p className="mt-3 text-sm sm:text-[15px] text-[#A1A1AA] leading-relaxed">
              {course.shortDescription}
            </p>

            {showOutcomes && (
              <div className="mt-5 pt-5 border-t border-white/10">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#FF8A00] mb-2">
                  Launch Status
                </p>
                <p className="text-sm text-white/80 leading-relaxed">
                  Admissions are not open yet. Leave your contact details to be notified first
                  when the curriculum and launch schedule are announced.
                </p>
              </div>
            )}
          </div>

          <div className="relative z-10 mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <Link
              to={`/contact?course=${encodeURIComponent(`${course.title} (Notify on Launch)`)}&mode=notify`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold text-white bg-white/[0.06] hover:bg-[#FF8A00] hover:text-[#08090C] border border-[#FF8A00]/55 rounded-xl transition-all duration-200 whitespace-nowrap"
            >
              <Bell className="w-4 h-4 shrink-0" aria-hidden="true" />
              Get Notified
            </Link>
            <Link
              to={`/courses/${course.slug}`}
              className="text-xs font-semibold text-[#A1A1AA] hover:text-[#FF8A00] transition-colors whitespace-nowrap py-1"
            >
              Preview Overview
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group relative h-full flex flex-col justify-between rounded-2xl bg-[#08090C]/95 backdrop-blur-sm border border-white/10 hover:border-[#FF8A00]/45 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_48px_rgba(0,0,0,0.5)]">
      {/* Subtle Top Orange Rim Glow on Hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#FF8A00]/85 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
      />

      {/* AI-Themed Visual Banner for Advanced Generative AI */}
      {isGenerativeAi && (
        <div className="relative h-32 w-full overflow-hidden border-b border-white/10 bg-[#111318]">
          <SafeImage
            src={siteConfig.visuals.aiTechnology}
            alt="Advanced Generative AI abstract neural architecture visual"
            fallbackTitle="Advanced Generative AI"
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#08090C] via-[#08090C]/35 to-transparent"
          />
          <span className="absolute bottom-2.5 left-6 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FF8A00]">
            Generative AI Track
          </span>
        </div>
      )}

      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-3 mb-5">
            <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/12 group-hover:border-[#FF8A00]/50 group-hover:bg-[#FF8A00]/12 text-[#FF8A00] flex items-center justify-center transition-colors duration-200 shrink-0">
              <CourseIcon name={course.icon} className="w-5 h-5" />
            </div>
            <span className="text-xs font-medium text-[#A1A1AA] tabular-nums text-right">
              Program {course.number} · {course.categoryLabel}
            </span>
          </div>

          <h3 className="text-xl sm:text-[22px] font-bold text-white tracking-tight leading-snug group-hover:text-[#FF8A00] transition-colors duration-200">
            {course.title}
          </h3>

          <p className="mt-3 text-sm sm:text-[15px] text-[#A1A1AA] leading-relaxed">
            {showOutcomes ? course.overview : course.shortDescription}
          </p>

          {showOutcomes && (
            <div className="mt-5 pt-5 border-t border-white/10">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#FF8A00] mb-3">
                Key Learning Outcomes
              </h4>
              <ul className="space-y-2">
                {course.learningOutcomes.slice(0, 3).map((outcome) => (
                  <li key={outcome} className="flex items-start gap-2.5 text-sm text-white/85">
                    <CheckCircle2
                      className="w-4 h-4 text-[#FF8A00] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          {showOutcomes ? (
            <>
              <Link
                to={`/courses/${course.slug}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold text-[#08090C] bg-[#FF8A00] hover:bg-[#FFA02E] rounded-xl transition-colors whitespace-nowrap"
              >
                Explore Course
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to={`/contact?course=${encodeURIComponent(course.title)}`}
                className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-3 text-xs sm:text-sm font-semibold text-white/85 hover:text-[#FF8A00] border border-white/12 hover:border-[#FF8A00]/40 rounded-xl transition-colors whitespace-nowrap"
              >
                Enquire Now
              </Link>
            </>
          ) : (
            <>
              <span className="text-xs text-[#A1A1AA]/85">
                Details &amp; fees on enquiry
              </span>
              <Link
                to={`/courses/${course.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-white group-hover:text-[#FF8A00] transition-colors whitespace-nowrap shrink-0 py-1"
              >
                Explore Course
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
