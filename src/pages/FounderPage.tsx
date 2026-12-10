import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Compass,
  Layers,
  Monitor,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { founderData, type ExpertiseIconKey } from '../data/founder';
import { FounderPortraitCard } from '../components/FounderMentorshipSection';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { FinalEnquiryCta } from '../components/FinalEnquiryCta';
import { Reveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { usePageMeta } from '../hooks/usePageMeta';

function ExpertiseIcon({ icon }: { icon: ExpertiseIconKey }) {
  const iconClass = 'w-4 h-4 text-[#FF8A00]';
  switch (icon) {
    case 'monitor':
      return <Monitor className={iconClass} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case 'layers':
      return <Layers className={iconClass} aria-hidden="true" />;
    case 'trending':
      return <TrendingUp className={iconClass} aria-hidden="true" />;
  }
}

export function FounderPage() {
  usePageMeta({
    title: 'Amit Biswas — Founder & Lead Trainer | Jangalmahal Digital Academy, Jhargram',
    description:
      'Meet Amit Biswas, Founder and Lead Trainer of Jangalmahal Digital Academy in Jhargram, West Bengal—Digital Marketing Professional, Performance Marketer, and AI Video Creator.',
  });

  return (
    <div>
      <PageHeroBanner
        kicker={founderData.eyebrow}
        title={
          <>
            Meet Your <span className="text-[#FF8A00]">Trainer</span>
          </>
        }
        subtitle="Dedicated guidance rooted in clarity, practical computer literacy, and modern Artificial Intelligence education for Jhargram and the Jangalmahal region."
      />

      {/* Profile Overview */}
      <section className="bg-white py-20 lg:py-24 border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Portrait Column */}
            <Reveal className="lg:col-span-5">
              <FounderPortraitCard eager />
            </Reveal>

            {/* Verified Profile Details */}
            <Reveal delay={0.08} className="lg:col-span-7 space-y-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FF8A00] mb-2">
                  {founderData.eyebrow}
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#111318] tracking-tight">
                  {founderData.name}
                </h2>
                <p className="mt-2 text-base font-medium text-[#52525B]">
                  {founderData.designation}
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#111318]">
                  Professional Introduction
                </h3>
                {founderData.fullIntroduction.map((paragraph, idx) => (
                  <p key={idx} className="text-[15px] text-[#52525B] leading-[1.75]">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="rounded-2xl bg-[#F5F6F8] border border-neutral-200 p-5 sm:p-6">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#111318] flex items-center justify-center shrink-0 mt-0.5">
                    <Briefcase className="w-4 h-4 text-[#FF8A00]" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#111318] mb-1.5">
                      Experience
                    </h3>
                    <p className="text-sm text-[#52525B] leading-relaxed">
                      {founderData.experienceSummary}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-200">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#111318] mb-4">
                  Areas of Expertise
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {founderData.areasOfExpertise.map((area) => (
                    <li
                      key={area.title}
                      className="flex items-center gap-3 text-sm font-medium text-[#111318] bg-[#F5F6F8] border border-neutral-200 hover:border-[#FF8A00]/50 rounded-xl p-4 transition-colors"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#111318] flex items-center justify-center shrink-0">
                        <ExpertiseIcon icon={area.icon} />
                      </div>
                      <span className="leading-snug">{area.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Teaching Philosophy */}
      <section className="bg-[#111318] text-white py-20 lg:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#FF8A00] mb-3">
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              Teaching Philosophy
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white">
              Principles That Guide Every Classroom Session
            </h2>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {founderData.teachingPhilosophy.map((item, idx) => (
              <StaggerItem key={item.title} className="h-full">
                <div className="h-full bg-[#08090C] border border-white/10 rounded-2xl p-7">
                  <p className="text-xs font-semibold text-[#FF8A00] tabular-nums mb-3">
                    0{idx + 1}
                  </p>
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2.5 text-sm text-[#A1A1AA] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Academy Vision */}
      <section className="bg-white py-20 lg:py-24">
        <Reveal className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-12 h-12 rounded-xl bg-[#111318] text-[#FF8A00] flex items-center justify-center mx-auto mb-6">
            <Compass className="w-6 h-6" aria-hidden="true" />
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF8A00] mb-3">
            Academy Vision
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#111318] leading-snug">
            {founderData.academyVisionNote}
          </h2>
          <div className="mt-8">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#08090C] bg-[#FF8A00] hover:bg-[#FFA02E] rounded-xl transition-all hover:shadow-[0_0_24px_rgba(255,138,0,0.4)] whitespace-nowrap"
            >
              Connect With JDA for Admission Guidance
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </section>

      <FinalEnquiryCta />
    </div>
  );
}
