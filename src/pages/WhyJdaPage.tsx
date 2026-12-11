import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Compass,
  Cpu,
  Laptop,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { SafeImage } from '../components/SafeImage';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { FinalEnquiryCta } from '../components/FinalEnquiryCta';
import { Reveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { usePageMeta } from '../hooks/usePageMeta';

const distinguishingFeatures = [
  {
    number: '01',
    title: 'Modern Computer Education Beyond Routine Basics',
    description:
      'Instead of repeating decades-old typing exercises without context, learners build genuine fluency in operating systems, office productivity, cloud workflows, and responsible digital habits.',
    icon: Laptop,
  },
  {
    number: '02',
    title: 'Integrated Artificial Intelligence Literacy',
    description:
      'AI is no longer optional knowledge. We teach what modern AI tools can do, where their limits lie, and how students and professionals can use them accurately and ethically.',
    icon: Cpu,
  },
  {
    number: '03',
    title: 'Structured, Step-by-Step Curriculum',
    description:
      'Every course follows an intentional progression—from foundational understanding to guided application—so beginners never feel lost and intermediate learners keep advancing.',
    icon: Compass,
  },
  {
    number: '04',
    title: 'Guided Practical Learning',
    description:
      'Concept explanations are paired directly with hands-on computer exercises so students gain comfort performing real tasks independently rather than memorizing theory alone.',
    icon: BookOpenCheck,
  },
  {
    number: '05',
    title: 'Beginner-Friendly, Respectful Environment',
    description:
      'School students, college learners, graduates, and adults starting from scratch are all welcomed in a calm environment where every question is answered patiently.',
    icon: Users,
  },
  {
    number: '06',
    title: 'Transparent, Honest Academic Positioning',
    description:
      'Jangalmahal Digital Academy focuses on real technology education—not exaggerated job guarantees or misleading hype. Skills are built steadily through disciplined learning.',
    icon: ShieldCheck,
  },
];

const comparisonRows = [
  {
    dimension: 'Educational Focus',
    ordinary: 'Often limited to repetitive shortcut memorization and dated software tasks.',
    jda: 'Structured computer foundations combined with modern AI tools and digital skills.',
  },
  {
    dimension: 'Approach to AI & Modern Tech',
    ordinary: 'Rarely integrated into regular student learning tracks.',
    jda: 'Core part of our identity: "শুধু কম্পিউটার শিক্ষা নয়, AI ও আধুনিক প্রযুক্তির পথে আগামীর প্রস্তুতি।"',
  },
  {
    dimension: 'Learning Pace & Guidance',
    ordinary: 'Crowded, rushed batches that leave complete beginners behind.',
    jda: 'Clear step-by-step explanations designed for beginners, students, and adult learners.',
  },
  {
    dimension: 'Academic Integrity',
    ordinary: 'Frequently relies on exaggerated guarantees or vague marketing claims.',
    jda: 'Transparent communication focused purely on structured, practical skill development.',
  },
];

export function WhyJdaPage() {
  usePageMeta({
    title: 'Why Choose JDA | Jangalmahal Digital Academy — Modern AI & Computer Institute in Jhargram',
    description:
      'Discover what sets Jangalmahal Digital Academy apart as a modern Computer and AI Education Institute in Jhargram, West Bengal.',
  });

  return (
    <div>
      <PageHeroBanner
        kicker="Why Choose JDA"
        title={
          <>
            A Modern Technology Education Institute—Not an Ordinary{' '}
            <span className="text-[#FF8A00]">Coaching Centre</span>
          </>
        }
        subtitle="We designed Jangalmahal Digital Academy around clarity, contemporary relevance, and practical guidance so learners in Jhargram gain skills that truly matter today."
      />

      {/* Editorial Feature Introduction */}
      <section className="bg-white py-20 lg:py-24 border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-neutral-200 bg-[#F5F6F8] aspect-[4/3] group">
                <SafeImage
                  src={siteConfig.visuals.whyJdaCurriculum}
                  alt="Structured modern technology curriculum and analytical workspace"
                  fallbackTitle="Structured Curriculum Design"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#FF8A00]">
                Educational Approach
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111318] leading-[1.16]">
                Learning Built for Understanding, Confidence, and Independence
              </h2>
              <p className="text-[15px] sm:text-base text-[#52525B] leading-relaxed">
                Knowing how to click through one software menu is not enough in an era shaped by
                cloud platforms, digital communication, and Artificial Intelligence. True computer
                education teaches learners how to think clearly with digital tools.
              </p>
              <ul className="space-y-3 pt-2">
                {[
                  'Clear explanations suitable for complete beginners and experienced students alike',
                  'Modern focus covering computers, AI tools, digital skills, and digital marketing',
                  'Balanced emphasis on conceptual understanding and guided hands-on practice',
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-[15px] text-[#111318]/85"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[#FF8A00] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3">
                <Link
                  to="/courses"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#111318] hover:bg-[#08090C] rounded-xl transition-colors whitespace-nowrap"
                >
                  Explore Our Learning Programs
                  <ArrowRight className="w-4 h-4 text-[#FF8A00]" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Six Distinguishing Features */}
      <section className="bg-[#111318] text-white py-20 lg:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#FF8A00] mb-3">
              Distinguishing Principles
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Six Pillars of Learning at JDA
            </h2>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {distinguishingFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <StaggerItem key={feature.number} className="h-full">
                  <div className="h-full bg-[#08090C] border border-white/10 hover:border-[#FF8A00]/40 rounded-2xl p-7 transition-colors">
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-11 h-11 rounded-xl bg-[#FF8A00]/12 border border-[#FF8A00]/30 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-[#FF8A00]" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-semibold text-[#A1A1AA]/70 tabular-nums">
                        {feature.number}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white leading-snug">{feature.title}</h3>
                    <p className="mt-2.5 text-sm text-[#A1A1AA] leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Editorial Comparison (Mobile Cards + Desktop Table) */}
      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#FF8A00] mb-3">
              Educational Perspective
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111318]">
              How JDA Approaches Modern Education Differently
            </h2>
          </Reveal>

          {/* Mobile Stacked Cards (Zero Horizontal Scroll Needed!) */}
          <div className="space-y-4 md:hidden">
            {comparisonRows.map((row) => (
              <div
                key={row.dimension}
                className="rounded-2xl border border-neutral-200 overflow-hidden bg-white"
              >
                <div className="bg-[#111318] text-white px-5 py-3.5">
                  <p className="text-sm font-bold">{row.dimension}</p>
                </div>
                <div className="p-5 space-y-4 text-sm">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#52525B] mb-1">
                      Conventional Model
                    </p>
                    <p className="text-[#52525B] leading-relaxed">{row.ordinary}</p>
                  </div>
                  <div className="pt-3 border-t border-neutral-100">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#FF8A00] mb-1">
                      Jangalmahal Digital Academy
                    </p>
                    <p className="text-[#111318] font-medium leading-relaxed">{row.jda}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Comparison Table */}
          <div className="hidden md:block overflow-hidden border border-neutral-200 rounded-2xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#08090C] text-white text-xs font-semibold uppercase tracking-wider">
                  <th className="py-4 px-6 w-1/4">Learning Dimension</th>
                  <th className="py-4 px-6 w-[37.5%] text-[#A1A1AA]">
                    Conventional Coaching Model
                  </th>
                  <th className="py-4 px-6 w-[37.5%] text-[#FF8A00]">
                    Jangalmahal Digital Academy
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 text-sm">
                {comparisonRows.map((row) => (
                  <tr key={row.dimension} className="bg-white">
                    <td className="py-5 px-6 font-bold text-[#111318] align-top">
                      {row.dimension}
                    </td>
                    <td className="py-5 px-6 text-[#52525B] leading-relaxed align-top">
                      {row.ordinary}
                    </td>
                    <td className="py-5 px-6 text-[#111318] font-medium leading-relaxed align-top bg-[#F5F6F8]/80">
                      {row.jda}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <FinalEnquiryCta />
    </div>
  );
}
