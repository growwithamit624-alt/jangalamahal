import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { coursesData } from '../data/courses';
import { faqData } from '../data/faq';
import { CourseCard } from '../components/CourseCard';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { FaqAccordion } from '../components/FaqAccordion';
import { FinalEnquiryCta } from '../components/FinalEnquiryCta';
import { Reveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { usePageMeta } from '../hooks/usePageMeta';

export function CoursesPage() {
  usePageMeta({
    title: 'Courses | Jangalmahal Digital Academy — Computer, AI & Generative AI in Jhargram',
    description:
      'Explore all six learning programs at Jangalmahal Digital Academy in Jhargram: Basic Computer Application, Advanced Computer & AI Office Productivity, AI & Digital Marketing Professional, Advanced AI & Technology, Advanced Generative AI, and Agentic AI. Admission going on for all courses.',
  });

  const courseFaqs = faqData.filter((item) => item.context === 'courses' || item.context === 'both');

  return (
    <div>
      <PageHeroBanner
        kicker="Learning Programs · 6 Courses"
        title={
          <>
            Structured Computer, <span className="text-[#FF8A00]">AI</span> &amp; Digital
            Technology Courses
          </>
        }
        subtitle="Admission is going on for all six programs—spanning Basic Computer Application, Advanced Computer & AI Office Productivity, AI & Digital Marketing, Advanced AI & Technology, Advanced Generative AI, and Agentic AI."
      />

      {/* All Six Signature Courses Grid */}
      <section className="bg-[#111318] text-white py-20 lg:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerGrid className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {coursesData.map((course) => (
              <StaggerItem key={course.id} className="h-full">
                <CourseCard course={course} showOutcomes />
              </StaggerItem>
            ))}
          </StaggerGrid>

          {/* Transparent Note on Fees & Duration */}
          <Reveal className="mt-12">
            <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <h3 className="text-base sm:text-lg font-semibold text-white">
                  Need guidance choosing the right course or checking batch details?
                </h3>
                <p className="text-sm text-[#A1A1AA] mt-1.5 leading-relaxed">
                  Exact batch timings, course fees, durations, and eligibility details are
                  confirmed directly during admission counselling so you receive accurate,
                  up-to-date information.
                </p>
              </div>
              <Link
                to="/contact"
                className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#08090C] bg-[#FF8A00] hover:bg-[#FFA02E] rounded-xl transition-colors whitespace-nowrap shrink-0"
              >
                Request Course Guidance
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Courses FAQ */}
      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#FF8A00] mb-3">
              Courses FAQ
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[#111318]">
              Questions About Programs &amp; Admission
            </h2>
          </Reveal>

          <FaqAccordion items={courseFaqs} />
        </div>
      </section>

      <FinalEnquiryCta />
    </div>
  );
}
