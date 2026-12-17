import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Briefcase,
  Camera,
  CheckCircle2,
  Compass,
  Cpu,
  GraduationCap,
  Laptop,
  Sparkles,
  Users,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { coursesData } from '../data/courses';
import { galleryItems } from '../data/gallery';
import { faqData } from '../data/faq';
import { CourseCard } from '../components/CourseCard';
import { FounderMentorshipSection } from '../components/FounderMentorshipSection';
import { SafeImage } from '../components/SafeImage';
import { FaqAccordion } from '../components/FaqAccordion';
import { FinalEnquiryCta } from '../components/FinalEnquiryCta';
import { HeroAiComposition, HeroParticleBackdrop } from '../components/HeroCanvasVisual';
import { AiTechVisual } from '../components/AiTechVisual';
import {
  MagneticWrapper,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import { usePageMeta } from '../hooks/usePageMeta';

const whyChoosePillars = [
  {
    number: '01',
    title: 'Modern Computer Education',
    description:
      'Goes beyond outdated syllabus notes to focus on clean digital workflows, real-world software literacy, and everyday technical confidence.',
    icon: Laptop,
  },
  {
    number: '02',
    title: 'AI & Technology Focus',
    description:
      'Introduces Artificial Intelligence and modern digital tools in a calm, understandable way so learners grasp how contemporary technology works.',
    icon: Cpu,
  },
  {
    number: '03',
    title: 'Structured Learning Programs',
    description:
      'Every track progresses logically from foundational concepts to applied skills—making learning clear, purposeful, and easy to follow.',
    icon: Compass,
  },
  {
    number: '04',
    title: 'Practical Guidance',
    description:
      'Emphasis on hands-on computer practice and guided exercises rather than passive memorization, helping concepts become lasting habits.',
    icon: CheckCircle2,
  },
  {
    number: '05',
    title: 'Beginner-Friendly Learning Environment',
    description:
      'A welcoming, patient classroom atmosphere built for school students, college learners, complete beginners, and adults learning at their own pace.',
    icon: Users,
  },
];

const aiRelevanceAreas = [
  {
    number: '01',
    title: 'In Education & Study',
    description:
      'Learners use computers and AI tools to organize study material, understand complex topics faster, improve writing clarity, and prepare structured academic projects.',
    icon: GraduationCap,
  },
  {
    number: '02',
    title: 'In Business & Work',
    description:
      'Modern organizations rely on digital documentation, data spreadsheets, online communication, and AI-assisted productivity to work accurately and save time.',
    icon: Briefcase,
  },
  {
    number: '03',
    title: 'In Everyday Digital Life',
    description:
      'From digital services and online safety to informed decision-making, understanding modern technology helps people navigate daily life independently.',
    icon: Sparkles,
  },
];

export function HomePage() {
  usePageMeta({
    title: 'Jangalmahal Digital Academy (JDA) | Computer & AI Training Centre in Jhargram',
    description:
      'Jangalmahal Digital Academy is a modern Computer & AI Training Centre in Jhargram, West Bengal offering structured Computer Education, Artificial Intelligence, Generative AI, and Digital Marketing programs.',
  });

  const prefersReduced = useReducedMotion();
  const homeFaqs = faqData.filter((item) => item.context === 'home' || item.context === 'both');
  const featuredGallery = galleryItems.filter((item) => item.featuredOnHome);

  return (
    <div>
      {/* SECTION 1: SIGNATURE CINEMATIC HERO */}
      <section className="relative bg-gradient-to-b from-[#08090C] via-[#0B0D12] to-[#111318] text-white pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-20 lg:pb-28 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-tech-grid opacity-80"
        />

        <HeroParticleBackdrop />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -left-24 w-[320px] sm:w-[520px] h-[320px] sm:h-[520px] rounded-full opacity-35"
          style={{
            background:
              'radial-gradient(circle, rgba(255,138,0,0.34) 0%, rgba(255,138,0,0.06) 45%, transparent 72%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-120px] right-[-10%] w-[360px] sm:w-[620px] h-[360px] sm:h-[620px] rounded-full opacity-30"
          style={{
            background:
              'radial-gradient(circle, rgba(255,138,0,0.28) 0%, rgba(255,138,0,0.05) 50%, transparent 75%)',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-6 xl:col-span-6 max-w-[590px]">
              {/* Eyebrow */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center gap-2.5 mb-5 sm:mb-6"
              >
                <span className="h-px w-6 bg-[#FF8A00]" aria-hidden="true" />
                <p className="text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase text-[#FF8A00]">
                  JANGALMAHAL DIGITAL ACADEMY · JHARGRAM
                </p>
              </motion.div>

              {/* Main Bengali Headline — 2 balanced lines on desktop */}
              <motion.h1
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="font-bengali text-[32px] min-[390px]:text-[35px] sm:text-[44px] lg:text-[44px] xl:text-[50px] font-semibold tracking-[-0.01em] leading-[1.24] sm:leading-[1.2] text-white"
              >
                <span className="block">কম্পিউটার থেকে AI—</span>
                <span className="block mt-1.5 sm:mt-2 text-[#FF8A00]">
                  শিখুন আগামীর প্রযুক্তি, আজই।
                </span>
              </motion.h1>

              {/* Supporting Copy */}
              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="font-bengali mt-5 sm:mt-6 text-[15.5px] sm:text-[17.5px] lg:text-[18.5px] font-normal text-[#B8BCC6] leading-[1.82] tracking-[0.005em] max-w-[560px]"
              >
                <span className="text-white font-medium">Modern Computer Education</span>,{' '}
                <span className="text-white font-medium">Artificial Intelligence</span> ও{' '}
                <span className="text-white font-medium">Digital Marketing</span>
                <span className="text-[#FF8A00]">—</span>শিখুন সহজভাবে, বাস্তব প্রয়োগের মাধ্যমে।
              </motion.p>

              {/* Primary & Secondary CTAs */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8 sm:mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
              >
                <MagneticWrapper strength={0.18} className="w-full sm:w-auto">
                  <Link
                    to="/courses"
                    className="group relative overflow-hidden w-full sm:w-auto min-h-[50px] inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 text-xs sm:text-[13px] font-semibold tracking-[0.08em] uppercase text-[#08090C] bg-[#FF8A00] hover:bg-[#FFA02E] rounded-xl transition-all duration-200 hover:shadow-[0_0_28px_rgba(255,138,0,0.45)] whitespace-nowrap"
                  >
                    <span
                      aria-hidden="true"
                      className="animate-jda-cta-sweep pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                    />
                    <span className="relative z-10">EXPLORE OUR COURSES</span>
                    <ArrowRight className="relative z-10 w-4 h-4" aria-hidden="true" />
                  </Link>
                </MagneticWrapper>

                <Link
                  to="/contact"
                  className="w-full sm:w-auto min-h-[50px] inline-flex items-center justify-center px-6 sm:px-7 py-3.5 text-xs sm:text-[13px] font-semibold tracking-[0.08em] uppercase text-white bg-white/[0.04] hover:bg-white/[0.1] border border-white/18 hover:border-[#FF8A00]/60 rounded-xl transition-all duration-200 backdrop-blur-sm whitespace-nowrap"
                >
                  ENQUIRE NOW
                </Link>
              </motion.div>

              {/* Four Learning Focus Areas */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.34 }}
                className="mt-9 sm:mt-10 pt-6 border-t border-white/10"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/50 mb-2.5">
                  Core Focus
                </p>
                <ul
                  aria-label="Core learning focus areas"
                  className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[13px] sm:text-sm font-medium text-[#D4D4D8]"
                >
                  <li>Computer Education</li>
                  <li aria-hidden="true" className="text-[#FF8A00] font-bold">
                    ·
                  </li>
                  <li>Artificial Intelligence</li>
                  <li aria-hidden="true" className="text-[#FF8A00] font-bold">
                    ·
                  </li>
                  <li>Generative AI</li>
                  <li aria-hidden="true" className="text-[#FF8A00] font-bold">
                    ·
                  </li>
                  <li>Digital Skills</li>
                </ul>
              </motion.div>
            </div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 xl:col-span-6 pt-2 lg:pt-0"
            >
              <HeroAiComposition />
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2: INTRODUCTION — EDITORIAL LIGHT COMPOSITION */}
      <section className="bg-white py-20 lg:py-28 border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal className="lg:col-span-7 space-y-6">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#FF8A00]">
                About Jangalmahal Digital Academy
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#111318] leading-[1.14]">
                Welcome to Jangalmahal Digital Academy
              </h2>
              <p className="text-base sm:text-lg text-[#111318]/85 leading-relaxed">
                Jangalmahal Digital Academy is a modern Computer and AI Training Centre in
                Jhargram, West Bengal. Our aim is to make computer education and modern technology
                learning accessible to students and learners through structured education and
                practical guidance.
              </p>
              <p className="text-[15px] text-[#52525B] leading-relaxed">
                Located at Bachurdoba (Near Jolsha Lodge), Jhargram, JDA bridges traditional
                computer literacy with contemporary Artificial Intelligence, Generative AI, and
                digital fluency for school students, college learners, graduates, beginners, and
                adults.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#111318] hover:bg-[#08090C] rounded-xl transition-all duration-200 hover:shadow-[0_10px_24px_rgba(17,19,24,0.2)] whitespace-nowrap"
                >
                  Learn More About JDA
                  <ArrowRight className="w-4 h-4 text-[#FF8A00]" aria-hidden="true" />
                </Link>
                <span className="text-xs font-medium text-[#52525B]">
                  Open Daily · {siteConfig.contact.officeHours}
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-neutral-200 bg-[#F5F6F8] aspect-[4/3.2] group">
                <SafeImage
                  src={siteConfig.visuals.aboutWorkstation}
                  alt="Modern computer learning workstation representing academic precision at Jangalmahal Digital Academy"
                  fallbackTitle="Modern Computer & AI Learning Environment"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#08090C]/75 via-transparent to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#FF8A00]">
                    Bachurdoba, Jhargram
                  </p>
                  <p className="text-sm text-white/90 mt-0.5">
                    Modern Computer &amp; AI Education Institute
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 3: ALL SIX LEARNING PROGRAMS (INCLUDING GENERATIVE AI & AGENTIC AI COMING SOON) */}
      <section className="relative bg-[#111318] text-white py-20 lg:py-28 overflow-hidden border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-tech-grid opacity-55"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[560px] h-[220px] rounded-full opacity-25"
          style={{
            background: 'radial-gradient(circle, rgba(255,138,0,0.4) 0%, transparent 72%)',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#FF8A00] mb-3">
                Our Courses · 6 Programs
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-white leading-[1.15]">
                Explore Our Learning Programs
              </h2>
              <p className="mt-3 text-[15px] sm:text-base text-[#A1A1AA] leading-relaxed">
                Three active programs open for admission enquiry—spanning Digital Marketing,
                Advanced AI &amp; Technology, and Advanced Generative AI—plus upcoming batches for
                Basic Computer Application, Computer &amp; AI Office Productivity, and Agentic AI.
              </p>
            </div>
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#FF8A00] transition-colors whitespace-nowrap shrink-0"
            >
              View All Courses
              <ArrowRight className="w-4 h-4 text-[#FF8A00]" aria-hidden="true" />
            </Link>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coursesData.map((course) => (
              <StaggerItem key={course.id} className="h-full">
                <CourseCard course={course} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* SECTION 4: WHY CHOOSE JDA — EDITORIAL LIGHT ARCHITECTURE */}
      <section className="bg-[#F5F6F8] py-20 lg:py-28 border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#FF8A00] mb-3">
                Why Choose JDA
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#111318] leading-[1.15]">
                Why Learn With JDA?
              </h2>
              <p className="mt-3 text-[15px] sm:text-base text-[#52525B] leading-relaxed">
                Built as a modern technology education institute focused on clear understanding,
                hands-on guidance, and lasting digital confidence.
              </p>
            </div>
            <Link
              to="/why-jda"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#111318] hover:text-[#FF8A00] transition-colors whitespace-nowrap shrink-0"
            >
              Our Educational Approach
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
            {whyChoosePillars.map((pillar, index) => {
              const Icon = pillar.icon;
              const colSpanClass = index < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
              return (
                <StaggerItem key={pillar.number} className={`${colSpanClass} h-full`}>
                  <div className="h-full bg-white border border-neutral-200 hover:border-[#111318]/30 rounded-2xl p-6 sm:p-7 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(17,19,24,0.06)]">
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-11 h-11 rounded-xl bg-[#111318] text-[#FF8A00] flex items-center justify-center">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-semibold text-[#A1A1AA] tabular-nums">
                        {pillar.number}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[#111318] leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#52525B] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* SECTION 5: AI & MODERN TECHNOLOGY — CINEMATIC DARK SHOWCASE */}
      <section className="relative bg-[#08090C] text-white py-20 lg:py-28 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-tech-grid opacity-65"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 right-[-12%] w-[460px] h-[460px] rounded-full opacity-25"
          style={{
            background: 'radial-gradient(circle, rgba(255,138,0,0.42) 0%, transparent 72%)',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#FF8A00]">
                AI &amp; Modern Technology
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight leading-[1.13] text-white">
                Understand Technology. Explore <span className="text-[#FF8A00]">AI</span>. Build
                Your Skills.
              </h2>
              <p className="text-base text-[#A1A1AA] leading-relaxed">
                Artificial Intelligence and modern digital software are no longer distant concepts
                reserved for research laboratories—they shape how students study, how businesses
                communicate, and how everyday work gets done.
              </p>
              <p className="text-[15px] text-[#A1A1AA]/85 leading-relaxed">
                At Jangalmahal Digital Academy, learners move beyond memorizing menus to genuinely
                understanding how computers, modern digital workflows, and AI tools work together.
              </p>

              <div className="pt-2">
                <MagneticWrapper strength={0.18} className="w-full sm:w-auto">
                  <Link
                    to="/courses"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#08090C] bg-[#FF8A00] hover:bg-[#FFA02E] rounded-xl transition-all duration-200 hover:shadow-[0_0_24px_rgba(255,138,0,0.45)] whitespace-nowrap"
                  >
                    Explore AI &amp; Technology Programs
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </MagneticWrapper>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-6">
              <AiTechVisual />
            </Reveal>
          </div>

          <StaggerGrid className="mt-14 pt-12 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {aiRelevanceAreas.map((area) => {
              const Icon = area.icon;
              return (
                <StaggerItem key={area.title} className="h-full">
                  <div className="h-full rounded-2xl bg-white/[0.03] border border-white/10 p-6 sm:p-7 hover:border-[#FF8A00]/35 transition-colors">
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-10 h-10 rounded-lg bg-[#FF8A00]/12 border border-[#FF8A00]/30 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-[#FF8A00]" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-semibold text-[#A1A1AA]/60 tabular-nums">
                        {area.number}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-white">{area.title}</h3>
                    <p className="mt-2.5 text-sm text-[#A1A1AA] leading-relaxed">
                      {area.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* SECTION 6: LEARNING BEYOND THE CLASSROOM (Editorial Showcase — No Standalone Gallery Link) */}
      <section className="bg-white py-20 lg:py-28 border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#FF8A00] mb-3">
              Academy Learning Environment
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#111318] leading-[1.15]">
              Learning Beyond the Classroom
            </h2>
            <p className="mt-3 text-[15px] sm:text-base text-[#52525B] leading-relaxed">
              Dedicated editorial space for real classroom photographs, computer practice sessions,
              AI projects, digital marketing exercises, and academy events. Authentic media will be
              published here once supplied.
            </p>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {featuredGallery.map((item, idx) => {
              const spanClass =
                idx === 0
                  ? 'md:col-span-7'
                  : idx === 1
                    ? 'md:col-span-5'
                    : 'md:col-span-4';

              const isFeaturedDark = idx === 0;

              return (
                <StaggerItem key={item.id} className={`${spanClass} h-full`}>
                  <div
                    className={`h-full flex flex-col rounded-2xl border overflow-hidden ${
                      isFeaturedDark
                        ? 'bg-[#111318] border-white/10 text-white'
                        : 'bg-[#F5F6F8] border-neutral-200 text-[#111318]'
                    }`}
                  >
                    <div
                      className={`relative h-52 sm:h-56 flex flex-col items-center justify-center p-6 text-center border-b ${
                        isFeaturedDark
                          ? 'bg-[#08090C] border-white/10'
                          : 'bg-[#F5F6F8] border-neutral-200/80'
                      }`}
                    >
                      {item.imageUrl ? (
                        <SafeImage
                          src={item.imageUrl}
                          alt={item.title}
                          loading="lazy"
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                      ) : (
                        <>
                          <div
                            className={`w-12 h-12 rounded-xl border border-dashed flex items-center justify-center mb-3.5 ${
                              isFeaturedDark
                                ? 'border-[#FF8A00]/45 bg-white/[0.03] text-[#FF8A00]'
                                : 'border-[#111318]/25 bg-white text-[#52525B]'
                            }`}
                          >
                            <Camera className="w-5 h-5" aria-hidden="true" />
                          </div>
                          <p
                            className={`text-xs font-semibold uppercase tracking-wider ${
                              isFeaturedDark ? 'text-white/80' : 'text-[#111318]/75'
                            }`}
                          >
                            {item.slotType}
                          </p>
                          <p
                            className={`text-xs mt-1 max-w-xs ${
                              isFeaturedDark ? 'text-[#A1A1AA]' : 'text-[#52525B]'
                            }`}
                          >
                            Editable slot · src/data/gallery.ts
                          </p>
                        </>
                      )}
                    </div>

                    <div
                      className={`p-5 sm:p-6 flex-1 flex flex-col justify-between ${
                        isFeaturedDark ? 'bg-[#111318]' : 'bg-white'
                      }`}
                    >
                      <div>
                        <p className="text-xs font-semibold text-[#FF8A00] mb-1.5">
                          {item.category}
                        </p>
                        <h3
                          className={`text-base sm:text-lg font-bold leading-snug ${
                            isFeaturedDark ? 'text-white' : 'text-[#111318]'
                          }`}
                        >
                          {item.title}
                        </h3>
                        <p
                          className={`text-sm mt-2 line-clamp-2 leading-relaxed ${
                            isFeaturedDark ? 'text-[#A1A1AA]' : 'text-[#52525B]'
                          }`}
                        >
                          {item.caption}
                        </p>
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* SECTION 7: GUIDED MENTORSHIP — MEET YOUR TRAINER */}
      <FounderMentorshipSection />

      {/* SECTION 8: FAQ — ANIMATED EDITORIAL ACCORDION */}
      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <Reveal className="lg:col-span-4 lg:sticky lg:top-28">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#FF8A00] mb-3">
                Frequently Asked Questions
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111318] leading-[1.15]">
                Clear Answers Before You Enroll
              </h2>
              <p className="mt-4 text-[15px] text-[#52525B] leading-relaxed">
                Straightforward, factual information for students, parents, and learners exploring
                Jangalmahal Digital Academy in Jhargram.
              </p>
              <div className="mt-6">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#111318] hover:text-[#FF8A00] transition-colors"
                >
                  Have another question? Contact JDA
                  <ArrowRight className="w-4 h-4 text-[#FF8A00]" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-8">
              <FaqAccordion items={homeFaqs} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 9: HIGH-IMPACT ORANGE & CHARCOAL ADMISSION CTA WITH VERIFIED CONTACT STRIP */}
      <FinalEnquiryCta />
    </div>
  );
}
