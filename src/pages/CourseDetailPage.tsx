import { Link, useParams } from 'react-router-dom';
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Clock,
  GraduationCap,
  Layers,
  UserCheck,
  Wrench,
} from 'lucide-react';
import { ADMISSION_STATUS_LABEL, coursesData, getCourseBySlug } from '../data/courses';
import { CourseIcon } from '../components/CourseIcon';
import { CourseModulesAccordion } from '../components/CourseModulesAccordion';
import { CourseCareerSection } from '../components/CourseCareerSection';
import { CertificateRecognitionSection } from '../components/CertificateRecognitionSection';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { FinalEnquiryCta } from '../components/FinalEnquiryCta';
import { Reveal } from '../components/MotionPrimitives';
import { usePageMeta } from '../hooks/usePageMeta';

export function CourseDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const course = slug ? getCourseBySlug(slug) : undefined;
  const isComingSoon = false;

  usePageMeta({
    title: course
      ? `${course.title} | Jangalmahal Digital Academy, Jhargram`
      : 'Course Not Found | Jangalmahal Digital Academy',
    description: course
      ? `${course.shortDescription} Offered by Jangalmahal Digital Academy (JDA) in Jhargram, West Bengal.`
      : 'Explore Computer, AI, and Digital Marketing courses at Jangalmahal Digital Academy in Jhargram.',
  });

  if (!course) {
    return (
      <div>
        <PageHeroBanner
          kicker="Learning Programs"
          title="Course Not Found"
          subtitle="The learning program you requested could not be found. Browse our available programs below."
        >
          <div className="mt-8">
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#08090C] bg-[#FF8A00] hover:bg-[#FFA02E] rounded-xl transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Back to All Courses
            </Link>
          </div>
        </PageHeroBanner>
      </div>
    );
  }

  const otherCourses = coursesData.filter((c) => c.id !== course.id).slice(0, 3);

  return (
    <div>
      {/* Dark Header Banner */}
      <section className="relative bg-[#08090C] text-white pt-28 sm:pt-32 lg:pt-36 pb-16 lg:pb-24 overflow-hidden border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-tech-grid opacity-70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[-10%] w-[440px] h-[440px] rounded-full opacity-28"
          style={{
            background: 'radial-gradient(circle, rgba(255,138,0,0.4) 0%, transparent 72%)',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/courses"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#A1A1AA] hover:text-[#FF8A00] transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Back to All Courses
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FF8A00] mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-[0.08em] uppercase bg-emerald-600 text-white border border-emerald-400/35 shadow-[0_0_16px_rgba(16,185,129,0.35)] whitespace-nowrap mr-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" aria-hidden="true" />
                  {ADMISSION_STATUS_LABEL}
                </span>
                <span>Program {course.number}</span>
                <span aria-hidden="true">·</span>
                <span>{course.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>Jhargram, West Bengal</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[48px] font-bold tracking-tight leading-[1.13]">
                {course.title}
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#C4C7CF] leading-relaxed max-w-2xl">
                {course.overview}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                {isComingSoon ? (
                  <Link
                    to={`/contact?course=${encodeURIComponent(`${course.title} (Notify on Launch)`)}&mode=notify`}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#08090C] bg-[#FF8A00] hover:bg-[#FFA02E] rounded-xl transition-all hover:shadow-[0_0_24px_rgba(255,138,0,0.4)] whitespace-nowrap"
                  >
                    <Bell className="w-4 h-4" aria-hidden="true" />
                    Get Notified on Launch
                  </Link>
                ) : (
                  <Link
                    to={`/contact?course=${encodeURIComponent(course.title)}`}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#08090C] bg-[#FF8A00] hover:bg-[#FFA02E] rounded-xl transition-all hover:shadow-[0_0_24px_rgba(255,138,0,0.4)] whitespace-nowrap"
                  >
                    Enquire About This Course
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                )}

                <a
                  href="#course-syllabus"
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 rounded-xl transition-colors whitespace-nowrap"
                >
                  {isComingSoon ? 'Planned Program Status' : 'Course Modules & Journey'}
                </a>
              </div>
            </div>

            {/* Key Facts Summary Card (No Fees Displayed) */}
            <aside className="lg:col-span-4 bg-[#111318]/90 backdrop-blur-md border border-white/12 rounded-2xl p-6 space-y-5">
              <div className="flex items-center gap-3 pb-4 border-b border-white/10">
                <div className="w-11 h-11 rounded-xl bg-[#FF8A00] text-[#08090C] flex items-center justify-center shrink-0">
                  <CourseIcon name={course.icon} className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-[#A1A1AA]">
                    {isComingSoon ? 'Upcoming Launch' : 'Program Summary'}
                  </p>
                  <p className="text-sm font-semibold text-white">{course.shortTitle}</p>
                </div>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#FF8A00] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#A1A1AA]">Course Duration</p>
                    <p className="text-white font-semibold mt-0.5">{course.duration}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <GraduationCap
                    className="w-4 h-4 text-[#FF8A00] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-[#A1A1AA]">Recommended Background</p>
                    <p className="text-white/90 mt-0.5 leading-snug">
                      {course.recommendedBackground}
                    </p>
                  </div>
                </div>

                {course.careerGuidance && (
                  <div className="flex items-start gap-3">
                    <Briefcase
                      className="w-4 h-4 text-[#FF8A00] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs text-[#A1A1AA]">Career Development Focus</p>
                      <a
                        href="#career-guidance"
                        className="text-white hover:text-[#FF8A00] transition-colors mt-0.5 inline-flex items-center gap-1 font-medium"
                      >
                        <span>{course.careerGuidance.sectionTitle}</span>
                        <ArrowDownRight className="w-3.5 h-3.5 text-[#FF8A00]" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <Award className="w-4 h-4 text-[#FF8A00] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#A1A1AA]">Certificate &amp; Recognition</p>
                    <a
                      href="#certificate-recognition"
                      className="text-white/90 hover:text-[#FF8A00] transition-colors mt-0.5 inline-flex items-center gap-1 text-xs font-medium"
                    >
                      <span>Explore Certification Details</span>
                      <ArrowDownRight className="w-3.5 h-3.5 text-[#FF8A00]" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Structured Program Snapshot: Duration, Recommended Background & Career Focus */}
      <section className="bg-[#F5F6F8] py-12 lg:py-16 border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Stack: Course Duration + Recommended Background */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
              <Reveal className="bg-white border border-neutral-200 rounded-2xl p-6 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#111318] text-[#FF8A00] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF8A00]">
                    Course Duration
                  </p>
                  <p className="mt-1 text-xl font-bold text-[#111318] tracking-tight">
                    {course.duration}
                  </p>
                  <p className="mt-1 text-xs text-[#52525B] leading-relaxed">
                    Structured classroom instruction paired with guided practical sessions.
                  </p>
                </div>
              </Reveal>

              <Reveal
                delay={0.05}
                className="bg-white border border-neutral-200 rounded-2xl p-6 flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-[#111318] text-[#FF8A00] flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF8A00]">
                    Recommended Background
                  </p>
                  <p className="mt-1 text-[15px] font-semibold text-[#111318] leading-snug">
                    {course.recommendedBackground}
                  </p>
                  <p className="mt-1.5 text-xs text-[#52525B] leading-relaxed">
                    Suggested learning readiness — not a strict admission barrier.
                  </p>
                </div>
              </Reveal>
            </div>

            {/* Right Feature Card: Career Development Focus */}
            {course.careerFocus ? (
              <Reveal
                delay={0.08}
                className="lg:col-span-7 bg-[#111318] text-white border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -right-16 w-56 h-56 rounded-full bg-[#FF8A00]/12 blur-3xl"
                />

                <div className="relative z-10">
                  <div className="flex items-center gap-2.5 mb-3">
                    <div className="w-9 h-9 rounded-lg bg-[#FF8A00]/15 border border-[#FF8A00]/35 flex items-center justify-center shrink-0">
                      <Briefcase className="w-4 h-4 text-[#FF8A00]" aria-hidden="true" />
                    </div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FF8A00]">
                      Career Development Focus
                    </p>
                  </div>

                  <p className="text-base sm:text-[17px] text-white/95 font-medium leading-relaxed">
                    {course.careerFocus.summary}
                  </p>

                  <div className="mt-5 pt-5 border-t border-white/10">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A1A1AA] mb-3">
                      Focus Areas
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {course.careerFocus.focusAreas.map((area) => (
                        <li
                          key={area}
                          className="flex items-center gap-2.5 text-sm text-white/90 bg-white/[0.04] border border-white/10 rounded-xl px-3.5 py-2.5"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-[#FF8A00] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {course.careerGuidance && (
                  <div className="relative z-10 mt-6 pt-5 border-t border-white/10 flex items-center justify-between gap-4">
                    <a
                      href="#career-guidance"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#FF8A00] hover:text-[#FFA02E] transition-colors"
                    >
                      <span>Explore Career Development</span>
                      <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <span className="hidden sm:inline text-xs text-[#A1A1AA]">
                      {course.careerGuidance.sectionTitle}
                    </span>
                  </div>
                )}
              </Reveal>
            ) : (
              <Reveal
                delay={0.08}
                className="lg:col-span-7 bg-[#111318] text-white border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-center"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FF8A00] mb-2">
                  Admission Going On
                </p>
                <h2 className="text-xl font-bold text-white">
                  Program Overview &amp; Admission Guidance
                </h2>
                <p className="mt-2.5 text-sm text-[#A1A1AA] leading-relaxed">
                  Detailed learning modules and batch schedules for {course.title} are shared
                  directly during admission counselling. Submit an enquiry to get started with
                  Jangalmahal Digital Academy.
                </p>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* Main Content Details: Who Can Join, Learning Outcomes, Accordion Modules, Method & Practice */}
      <section className="bg-white py-16 lg:py-24 border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Reveal className="bg-[#F5F6F8] border border-neutral-200 rounded-2xl p-6 sm:p-8">
              <div className="flex items-center gap-2.5 mb-5">
                <UserCheck className="w-5 h-5 text-[#FF8A00]" aria-hidden="true" />
                <h2 className="text-xl font-bold text-[#111318]">Who Can Join</h2>
              </div>
              <ul className="space-y-3">
                {course.whoCanJoin.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] text-[#111318]/85">
                    <CheckCircle2
                      className="w-4 h-4 text-[#FF8A00] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal
              delay={0.08}
              className="bg-[#F5F6F8] border border-neutral-200 rounded-2xl p-6 sm:p-8"
            >
              <div className="flex items-center gap-2.5 mb-5">
                <BookOpen className="w-5 h-5 text-[#FF8A00]" aria-hidden="true" />
                <h2 className="text-xl font-bold text-[#111318]">Learning Outcomes</h2>
              </div>
              <ul className="space-y-3">
                {course.learningOutcomes.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] text-[#111318]/85">
                    <CheckCircle2
                      className="w-4 h-4 text-[#FF8A00] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Course Modules & Learning Journey (Expandable Accordion Cards) */}
          <CourseModulesAccordion syllabus={course.syllabus} isComingSoon={isComingSoon} />

          {/* Learning Method + Practical Activities */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Reveal className="border border-neutral-200 rounded-2xl p-6 sm:p-8">
              <div className="flex items-center gap-2.5 mb-5">
                <Layers className="w-5 h-5 text-[#FF8A00]" aria-hidden="true" />
                <h2 className="text-xl font-bold text-[#111318]">Learning Method</h2>
              </div>
              <ul className="space-y-3">
                {course.learningMethod.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] text-[#52525B]">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#111318] mt-2 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.08} className="border border-neutral-200 rounded-2xl p-6 sm:p-8">
              <div className="flex items-center gap-2.5 mb-5">
                <Wrench className="w-5 h-5 text-[#FF8A00]" aria-hidden="true" />
                <h2 className="text-xl font-bold text-[#111318]">
                  Projects &amp; Practical Activities
                </h2>
              </div>
              <ul className="space-y-3">
                {course.practicalActivities.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] text-[#52525B]">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#FF8A00] mt-2 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Course-Specific Career Guidance & Professional Development */}
      {course.careerGuidance && (
        <CourseCareerSection courseTitle={course.title} guidance={course.careerGuidance} />
      )}

      {/* Certificate & Recognition Section (Per-Course Ready + Zoom Lightbox + Verification-Safe) */}
      <CertificateRecognitionSection
        courseTitle={course.title}
        duration={course.duration}
        certificate={course.certificate}
      />

      {/* Other Learning Programs */}
      <section className="bg-white py-16 lg:py-20 border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#111318] mb-8">Explore Other JDA Programs</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherCourses.map((other) => (
              <Link
                key={other.id}
                to={`/courses/${other.slug}`}
                className="group bg-[#F5F6F8]/70 hover:bg-white border border-neutral-200 rounded-2xl p-6 hover:border-[#111318]/40 transition-all hover:-translate-y-0.5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <p className="text-xs font-semibold text-[#FF8A00]">
                      Program {other.number} · {other.categoryLabel}
                    </p>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-600 text-white whitespace-nowrap shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-white" aria-hidden="true" />
                      {ADMISSION_STATUS_LABEL}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#111318] group-hover:text-[#FF8A00] transition-colors">
                    {other.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#52525B] line-clamp-2">
                    {other.shortDescription}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#111318]">
                  Explore Course
                  <ArrowRight className="w-3.5 h-3.5 text-[#FF8A00]" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalEnquiryCta
        headline={
          isComingSoon
            ? `Want to be notified when ${course.title} launches?`
            : `Interested in ${course.title}?`
        }
        description={
          isComingSoon
            ? `Register your interest through our contact form and we will reach out as soon as ${course.title} opens for admission.`
            : 'Submit an admission enquiry to receive confirmed batch timings, syllabus details, and course guidance from Jangalmahal Digital Academy.'
        }
      />
    </div>
  );
}
