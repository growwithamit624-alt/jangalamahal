import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  CheckCircle2,
  Clock,
  IndianRupee,
  Layers,
  UserCheck,
  Wrench,
} from 'lucide-react';
import { coursesData, getCourseBySlug } from '../data/courses';
import { CourseIcon } from '../components/CourseIcon';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { FinalEnquiryCta } from '../components/FinalEnquiryCta';
import { Reveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { usePageMeta } from '../hooks/usePageMeta';

export function CourseDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const course = slug ? getCourseBySlug(slug) : undefined;
  const isComingSoon = course?.status === 'coming_soon';

  usePageMeta({
    title: course
      ? `${course.title}${isComingSoon ? ' (Coming Soon)' : ''} | Jangalmahal Digital Academy, Jhargram`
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
                {isComingSoon && (
                  <span className="inline-flex items-center px-3 py-1 rounded-md text-[11px] font-bold bg-[#FF8A00] text-[#08090C] mr-1">
                    COMING SOON
                  </span>
                )}
                <span>Program {course.number}</span>
                <span aria-hidden="true">·</span>
                <span>{course.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>Jhargram, West Bengal</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[48px] font-bold tracking-tight leading-[1.13]">
                {course.title}
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#A1A1AA] leading-relaxed max-w-2xl">
                {course.overview}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                {isComingSoon ? (
                  <Link
                    to="/contact?course=Agentic%20AI%20(Notify%20on%20Launch)&mode=notify"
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
                  {isComingSoon ? 'Planned Program Status' : 'View Syllabus Structure'}
                </a>
              </div>
            </div>

            {/* Key Facts Summary Card */}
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
                    <p className="text-white/90 mt-0.5">{course.duration}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <UserCheck
                    className="w-4 h-4 text-[#FF8A00] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-[#A1A1AA]">Eligibility</p>
                    <p className="text-white/90 mt-0.5">{course.eligibility}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <IndianRupee
                    className="w-4 h-4 text-[#FF8A00] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-[#A1A1AA]">Course Fees</p>
                    <p className="text-white/90 mt-0.5">{course.fees}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Award className="w-4 h-4 text-[#FF8A00] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#A1A1AA]">Certificate Information</p>
                    <p className="text-white/80 text-xs mt-0.5 leading-relaxed">
                      {course.certificateInfo}
                    </p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Main Content Details */}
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

          {/* Complete Syllabus Structure */}
          <div id="course-syllabus" className="scroll-mt-28">
            <Reveal className="max-w-2xl mb-8">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#FF8A00] mb-2">
                {isComingSoon ? 'Upcoming Curriculum' : 'Curriculum Overview'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#111318]">
                {isComingSoon ? 'Planned Launch Status' : 'Complete Syllabus Outline'}
              </h2>
              <p className="mt-2 text-sm text-[#52525B]">
                The structured modules below can be updated directly from{' '}
                <code className="text-xs bg-[#F5F6F8] px-1.5 py-0.5 rounded border border-neutral-200 text-[#111318]">
                  src/data/courses.ts
                </code>{' '}
                as detailed topic lists are finalized.
              </p>
            </Reveal>

            <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {course.syllabus.map((mod) => (
                <StaggerItem key={mod.moduleNumber}>
                  <div className="h-full bg-white border border-neutral-200 hover:border-[#111318]/30 rounded-2xl p-6 transition-colors">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#FF8A00] mb-2">
                      {mod.moduleNumber}
                    </p>
                    <h3 className="text-base font-bold text-[#111318]">{mod.title}</h3>
                    <p className="mt-2 text-xs text-[#52525B]">{mod.statusNote}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>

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

      {/* Other Learning Programs */}
      <section className="bg-[#F5F6F8] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#111318] mb-8">Explore Other JDA Programs</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherCourses.map((other) => (
              <Link
                key={other.id}
                to={`/courses/${other.slug}`}
                className="group bg-white border border-neutral-200 rounded-2xl p-6 hover:border-[#111318]/40 transition-all hover:-translate-y-0.5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <p className="text-xs font-semibold text-[#FF8A00]">
                      Program {other.number} · {other.categoryLabel}
                    </p>
                    {other.status === 'coming_soon' && (
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#111318] text-[#FF8A00]">
                        Coming Soon
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-bold text-[#111318] group-hover:text-[#FF8A00] transition-colors">
                    {other.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#52525B] line-clamp-2">
                    {other.shortDescription}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#111318]">
                  {other.status === 'coming_soon' ? 'Preview Launch Info' : 'Explore Course'}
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
            ? 'Want to be notified when Agentic AI launches?'
            : `Interested in ${course.title}?`
        }
        description={
          isComingSoon
            ? 'Register your interest through our contact form and we will reach out as soon as Agentic AI opens for admission.'
            : 'Submit an admission enquiry to receive confirmed batch timings, fee structure, and guidance from Jangalmahal Digital Academy.'
        }
      />
    </div>
  );
}
