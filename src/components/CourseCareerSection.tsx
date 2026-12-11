import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  FileText,
  FolderKanban,
  Globe,
  Handshake,
  Image,
  LayoutDashboard,
  Mail,
  Megaphone,
  PenTool,
  Sparkles,
  Table2,
  Video,
  Workflow,
} from 'lucide-react';
import type { CareerAreaIcon, CourseCareerGuidance } from '../data/courses';
import { Reveal, StaggerGrid, StaggerItem } from './MotionPrimitives';

const philosophySteps = [
  { step: '01', label: 'Learn Skills' },
  { step: '02', label: 'Apply Skills' },
  { step: '03', label: 'Build Practical Experience' },
  { step: '04', label: 'Explore Career Opportunities' },
];

function CareerIcon({ name, className = 'w-4 h-4' }: { name: CareerAreaIcon; className?: string }) {
  switch (name) {
    case 'briefcase':
      return <Briefcase className={className} aria-hidden="true" />;
    case 'file-text':
      return <FileText className={className} aria-hidden="true" />;
    case 'table':
      return <Table2 className={className} aria-hidden="true" />;
    case 'mail':
      return <Mail className={className} aria-hidden="true" />;
    case 'clipboard-check':
      return <ClipboardCheck className={className} aria-hidden="true" />;
    case 'layout-dashboard':
      return <LayoutDashboard className={className} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'workflow':
      return <Workflow className={className} aria-hidden="true" />;
    case 'pen-tool':
      return <PenTool className={className} aria-hidden="true" />;
    case 'image':
      return <Image className={className} aria-hidden="true" />;
    case 'video':
      return <Video className={className} aria-hidden="true" />;
    case 'globe':
      return <Globe className={className} aria-hidden="true" />;
    case 'folder-kanban':
      return <FolderKanban className={className} aria-hidden="true" />;
    case 'handshake':
      return <Handshake className={className} aria-hidden="true" />;
    case 'megaphone':
      return <Megaphone className={className} aria-hidden="true" />;
    case 'compass':
      return <Compass className={className} aria-hidden="true" />;
  }
}

interface CourseCareerSectionProps {
  courseTitle: string;
  guidance: CourseCareerGuidance;
}

export function CourseCareerSection({ courseTitle, guidance }: CourseCareerSectionProps) {
  const hasPhases = Boolean(guidance.phases && guidance.phases.length > 0);
  const hasGroups = Boolean(guidance.applicationGroups && guidance.applicationGroups.length > 0);

  return (
    <section
      id="career-guidance"
      aria-labelledby="career-guidance-heading"
      className="relative bg-[#0B0D12] text-white py-20 lg:py-24 border-b border-white/10 overflow-hidden scroll-mt-24"
    >
      {/* Subtle architectural background grid & restrained orange glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-tech-grid opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-8%] w-[420px] h-[420px] rounded-full opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(255,138,0,0.45) 0%, transparent 72%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header + Skill-to-Work Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <Reveal className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3 mb-3.5">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#FF8A00]">
                <span className="h-px w-6 bg-[#FF8A00]" aria-hidden="true" />
                Career Guidance &amp; Professional Development
              </span>
              {guidance.durationBadge && (
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/80 bg-white/[0.06] border border-white/12 px-2.5 py-0.5 rounded-md">
                  {guidance.durationBadge}
                </span>
              )}
            </div>

            <h2
              id="career-guidance-heading"
              className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-[1.15]"
            >
              {guidance.sectionTitle}
            </h2>

            <p className="mt-4 text-[15px] sm:text-base text-[#C4C7CF] leading-relaxed max-w-2xl">
              {guidance.introduction}
            </p>
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-5">
            <div className="rounded-2xl bg-[#111318] border border-white/10 p-5 sm:p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FF8A00] mb-2">
                Skill-to-Work Connection
              </p>
              <p className="text-sm text-[#D4D4D8] leading-relaxed">
                {guidance.skillToWorkSummary}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Consistent Educational Philosophy Strip */}
        <Reveal>
          <div className="rounded-2xl bg-[#111318]/90 border border-white/10 px-5 py-4 sm:px-6 sm:py-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-3">
              {philosophySteps.map((item, idx) => (
                <div
                  key={item.step}
                  className="flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-7 h-7 rounded-lg bg-[#FF8A00]/14 border border-[#FF8A00]/35 text-[#FF8A00] text-xs font-bold tabular-nums flex items-center justify-center shrink-0">
                      {item.step}
                    </span>
                    <span className="text-sm font-semibold text-white leading-snug">
                      {item.label}
                    </span>
                  </div>
                  {idx < philosophySteps.length - 1 && (
                    <ArrowRight
                      className="hidden lg:block w-4 h-4 text-[#FF8A00]/70 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Course 4 Multi-Phase Roadmap (Months 11 & 12) */}
        {hasPhases && guidance.phases && (
          <div className="space-y-6">
            {guidance.phasesConnectionNote && (
              <Reveal>
                <div className="rounded-2xl bg-[#FF8A00]/[0.07] border border-[#FF8A00]/30 px-5 py-4 sm:px-6 flex items-start gap-3.5">
                  <Compass className="w-5 h-5 text-[#FF8A00] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-sm text-white/90 leading-relaxed">
                    {guidance.phasesConnectionNote}
                  </p>
                </div>
              </Reveal>
            )}

            <StaggerGrid className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {guidance.phases.map((phase) => (
                <StaggerItem key={phase.phaseLabel} className="h-full">
                  <div className="h-full rounded-2xl bg-[#111318] border border-white/12 hover:border-[#FF8A00]/45 p-6 sm:p-8 transition-colors duration-300 flex flex-col">
                    <div className="flex items-center justify-between gap-3 pb-5 border-b border-white/10">
                      <div>
                        <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[#08090C] bg-[#FF8A00] px-2.5 py-1 rounded-md mb-2.5">
                          {phase.phaseLabel}
                        </span>
                        <h3 className="text-xl font-bold text-white tracking-tight">
                          {phase.title}
                        </h3>
                      </div>
                    </div>

                    <p className="mt-4 text-sm text-[#A1A1AA] leading-relaxed">
                      {phase.summary}
                    </p>

                    <ul className="mt-6 space-y-3 flex-1">
                      {phase.topics.map((topic, tIdx) => (
                        <li
                          key={topic}
                          className="flex items-start gap-3 text-sm text-white/90 leading-relaxed"
                        >
                          <span className="text-[11px] font-semibold text-[#FF8A00] tabular-nums mt-0.5 w-5 shrink-0">
                            {String(tIdx + 1).padStart(2, '0')}
                          </span>
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        )}

        {/* Courses 1, 2, 3, and Digital Marketing Application Areas Grid */}
        {hasGroups && guidance.applicationGroups && (
          <StaggerGrid
            className={`grid grid-cols-1 gap-6 ${
              guidance.applicationGroups.length === 2
                ? 'md:grid-cols-2'
                : 'md:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {guidance.applicationGroups.map((group) => (
              <StaggerItem key={group.title} className="h-full">
                <div className="group h-full rounded-2xl bg-[#111318] border border-white/10 hover:border-[#FF8A00]/45 p-6 sm:p-7 transition-all duration-300 flex flex-col">
                  <div className="flex items-start gap-3.5 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-[#FF8A00]/12 border border-[#FF8A00]/30 group-hover:border-[#FF8A00]/55 text-[#FF8A00] flex items-center justify-center shrink-0 transition-colors">
                      <CareerIcon name={group.icon} className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                        {group.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#A1A1AA]">{group.subtitle}</p>
                    </div>
                  </div>

                  <ul className="space-y-3 pt-4 border-t border-white/8 flex-1">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-white/88 leading-relaxed"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#FF8A00] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        )}

        {/* Positioning + Portfolio / Practical Demonstration Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <Reveal className="lg:col-span-6">
            <div className="h-full rounded-2xl bg-white text-[#111318] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="inline-block text-[11px] font-bold uppercase tracking-[0.14em] text-[#FF8A00] bg-[#111318] px-3 py-1 rounded-md mb-4">
                  {guidance.positioningBadge}
                </span>
                <h3 className="text-xl font-bold text-[#111318] tracking-tight">
                  {guidance.positioningTitle}
                </h3>
                <p className="mt-3 text-[15px] text-[#52525B] leading-relaxed">
                  {guidance.positioningDescription}
                </p>
              </div>
              <p className="mt-6 pt-4 border-t border-neutral-200 text-xs text-[#52525B] leading-relaxed">
                Note: Jangalmahal Digital Academy provides structured education and realistic career
                guidance for {courseTitle} without guaranteeing jobs, clients, internships, or
                income.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="h-full rounded-2xl bg-[#111318] border border-white/12 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="w-9 h-9 rounded-lg bg-[#FF8A00]/14 border border-[#FF8A00]/30 flex items-center justify-center shrink-0">
                    <ClipboardCheck className="w-4 h-4 text-[#FF8A00]" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                    {guidance.portfolioOrReadinessTitle}
                  </h3>
                </div>

                <ul className="space-y-3.5 mt-5">
                  {guidance.portfolioOrReadinessPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm text-[#D4D4D8] leading-relaxed"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[#FF8A00] mt-2 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
