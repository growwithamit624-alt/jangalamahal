import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CheckCircle2, ChevronDown, Wrench } from 'lucide-react';
import type { SyllabusSection } from '../data/courses';
import { Reveal } from './MotionPrimitives';

interface CourseModulesAccordionProps {
  syllabus: SyllabusSection[];
  isComingSoon?: boolean;
}

export function CourseModulesAccordion({
  syllabus,
  isComingSoon = false,
}: CourseModulesAccordionProps) {
  const prefersReduced = useReducedMotion();
  const [openIndices, setOpenIndices] = useState<number[]>([0]);

  const allExpanded = openIndices.length === syllabus.length;

  const toggleIndex = (idx: number) => {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  const toggleAll = () => {
    if (allExpanded) {
      setOpenIndices([]);
    } else {
      setOpenIndices(syllabus.map((_, idx) => idx));
    }
  };

  return (
    <div id="course-syllabus" className="scroll-mt-28">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <Reveal className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#FF8A00] mb-2.5">
            <span className="h-px w-6 bg-[#FF8A00]" aria-hidden="true" />
            <span>{isComingSoon ? 'Upcoming Curriculum' : 'Structured Syllabus'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111318]">
            {isComingSoon ? 'Planned Launch Status' : 'Course Modules & Learning Journey'}
          </h2>
          <p className="mt-2 text-sm sm:text-[15px] text-[#52525B] leading-relaxed">
            {isComingSoon
              ? 'Preview the planned focus areas for this upcoming Jangalmahal Digital Academy program.'
              : 'Explore the topics, practical skills and projects covered throughout this course.'}
          </p>
        </Reveal>

        {syllabus.length > 1 && (
          <button
            type="button"
            onClick={toggleAll}
            className="self-start sm:self-end text-xs font-semibold text-[#111318] hover:text-[#FF8A00] bg-[#F5F6F8] hover:bg-neutral-200/70 border border-neutral-200 px-3.5 py-2 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            {allExpanded ? 'Collapse All Modules' : 'Expand All Modules'}
          </button>
        )}
      </div>

      <div className="space-y-3.5">
        {syllabus.map((mod, idx) => {
          const isOpen = openIndices.includes(idx);
          const panelId = `module-panel-${idx}`;
          const buttonId = `module-trigger-${idx}`;

          return (
            <div
              key={`${mod.moduleNumber}-${mod.title}`}
              className={`rounded-2xl border transition-all duration-250 overflow-hidden ${
                isOpen
                  ? 'bg-white border-[#111318]/25 shadow-[0_12px_32px_rgba(17,19,24,0.06)]'
                  : 'bg-[#F5F6F8]/70 border-neutral-200 hover:border-neutral-300 hover:bg-white'
              }`}
            >
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleIndex(idx)}
                  className="w-full text-left px-5 sm:px-7 py-5 flex items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="flex items-start sm:items-center gap-3.5 sm:gap-4 min-w-0">
                    <span
                      className={`inline-flex items-center justify-center px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-[0.12em] shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-[#FF8A00] text-[#08090C]'
                          : 'bg-[#111318] text-[#FF8A00]'
                      }`}
                    >
                      {mod.moduleNumber}
                    </span>
                    <div className="min-w-0">
                      <span className="block text-base sm:text-[17px] font-bold text-[#111318] leading-snug">
                        {mod.title}
                      </span>
                      {!isOpen && (
                        <span className="hidden sm:block mt-0.5 text-xs text-[#52525B] truncate">
                          {mod.summary}
                        </span>
                      )}
                    </div>
                  </div>

                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? 'bg-[#111318] text-[#FF8A00]'
                        : 'bg-white border border-neutral-200 text-[#111318]'
                    }`}
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-250 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                </button>
              </h3>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    initial={prefersReduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 sm:px-7 pb-6 pt-1 border-t border-neutral-100 space-y-5">
                      <p className="text-sm text-[#52525B] leading-relaxed pt-3">
                        {mod.summary}
                      </p>

                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111318]/60 mb-3">
                          Key Topics Covered
                        </p>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {mod.topics.map((topic) => (
                            <li
                              key={topic}
                              className="flex items-start gap-2.5 text-sm text-[#111318]/90 leading-relaxed"
                            >
                              <CheckCircle2
                                className="w-4 h-4 text-[#FF8A00] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {mod.practicalProject && (
                        <div className="rounded-xl bg-[#111318] text-white px-4 py-3.5 sm:px-5 flex items-start gap-3">
                          <div className="w-7 h-7 rounded-lg bg-[#FF8A00]/15 border border-[#FF8A00]/35 flex items-center justify-center shrink-0 mt-0.5">
                            <Wrench className="w-3.5 h-3.5 text-[#FF8A00]" aria-hidden="true" />
                          </div>
                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF8A00]">
                              Practical Activity &amp; Project
                            </p>
                            <p className="mt-0.5 text-sm text-white/90 leading-relaxed">
                              {mod.practicalProject}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
