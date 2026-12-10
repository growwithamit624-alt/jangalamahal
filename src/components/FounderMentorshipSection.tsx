import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  Layers,
  MapPin,
  Monitor,
  Sparkles,
  TrendingUp,
  User,
} from 'lucide-react';
import { founderData, type ExpertiseIconKey } from '../data/founder';
import { SafeImage } from './SafeImage';
import { Reveal, StaggerGrid, StaggerItem } from './MotionPrimitives';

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

export function FounderPortraitCard({ eager = false }: { eager?: boolean }) {
  return (
    <div className="group relative w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[400px] mx-auto">
      {/* Subtle orange ambient aura behind portrait */}
      <div
        className="pointer-events-none absolute -inset-1 rounded-[26px] bg-gradient-to-br from-[#FF8A00]/28 via-white/5 to-transparent opacity-60 group-hover:opacity-95 blur-md transition-opacity duration-500"
        aria-hidden="true"
      />

      <div className="relative rounded-3xl bg-[#08090C] border border-white/12 group-hover:border-[#FF8A00]/40 overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.45)] transition-colors duration-300">
        {/* Top corner precision accent */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-[#FF8A00]/65 to-transparent"
          aria-hidden="true"
        />

        {/* Portrait Frame — 4:5 editorial ratio tailored for studio portrait */}
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#0D1016]">
          {founderData.photoUrl ? (
            <SafeImage
              src={founderData.photoUrl}
              alt={founderData.photoAlt}
              loading={eager ? 'eager' : 'lazy'}
              className="w-full h-full object-cover object-[50%_18%] transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="relative w-full h-full flex flex-col items-center justify-center p-8 text-center">
              {/* Subtle architectural grid & radial spotlight */}
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.14]"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(255,255,255,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.14) 1px, transparent 1px)',
                  backgroundSize: '32px 32px',
                }}
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 rounded-full bg-[#FF8A00]/14 blur-3xl"
                aria-hidden="true"
              />

              {/* Clean architectural portrait placeholder */}
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#111318] border border-[#FF8A00]/40 shadow-[0_0_32px_rgba(255,138,0,0.16)] flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-105">
                  <User className="w-11 h-11 text-[#FF8A00]" aria-hidden="true" />
                </div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF8A00]">
                  Trainer Portrait
                </p>
                <p className="mt-2 text-lg font-bold text-white tracking-tight">
                  {founderData.name}
                </p>
                <p className="mt-1 text-xs text-[#A1A1AA] max-w-[220px] leading-relaxed">
                  {founderData.role}
                </p>
              </div>
            </div>
          )}

          {/* Bottom gradient scrim for smooth integration with footer bar */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#08090C] to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Verified Profile Footer Bar inside Portrait Card */}
        <div className="relative px-5 py-4 bg-[#08090C] border-t border-white/10 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-sm font-bold text-white truncate">{founderData.name}</p>
            <p className="mt-0.5 flex items-center gap-1 text-xs text-[#A1A1AA] truncate">
              <MapPin className="w-3 h-3 text-[#FF8A00] shrink-0" aria-hidden="true" />
              <span className="truncate">{founderData.location}</span>
            </p>
          </div>
          <div className="shrink-0 text-right pl-3 border-l border-white/10">
            <p className="text-sm font-bold text-[#FF8A00] tabular-nums leading-none">
              {founderData.experienceBadgeValue}
            </p>
            <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.12em] text-[#A1A1AA]">
              {founderData.experienceBadgeLabel}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FounderMentorshipSection() {
  return (
    <section
      id="meet-your-trainer"
      aria-labelledby="meet-your-trainer-heading"
      className="bg-[#F5F6F8] py-20 lg:py-28 border-b border-neutral-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative rounded-3xl bg-[#111318] text-white border border-white/10 overflow-hidden shadow-[0_28px_72px_rgba(8,9,12,0.18)]">
            {/* Ambient subtle lighting */}
            <div
              className="pointer-events-none absolute -top-28 -right-24 w-80 h-80 rounded-full bg-[#FF8A00]/10 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-28 -left-20 w-72 h-72 rounded-full bg-[#FF8A00]/6 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative grid grid-cols-1 lg:grid-cols-12 items-center">
              {/* Left Column: Founder Portrait */}
              <div className="lg:col-span-5 p-6 sm:p-10 lg:p-12 bg-[#0B0D12]/90 border-b lg:border-b-0 lg:border-r border-white/10 flex items-center justify-center self-stretch">
                <FounderPortraitCard />
              </div>

              {/* Right Column: Verified Profile Details */}
              <div className="lg:col-span-7 p-6 sm:p-10 lg:p-14 flex flex-col justify-center">
                {/* Eyebrow & Heading */}
                <div className="flex items-center gap-2.5 mb-3">
                  <span className="h-px w-7 bg-[#FF8A00]" aria-hidden="true" />
                  <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#FF8A00]">
                    {founderData.eyebrow}
                  </p>
                </div>

                <h2
                  id="meet-your-trainer-heading"
                  className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-[1.12]"
                >
                  {founderData.sectionHeading}
                </h2>

                {/* Name & Designation */}
                <div className="mt-6 pb-5 border-b border-white/10">
                  <h3 className="text-2xl font-bold text-white tracking-tight">
                    {founderData.name}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-[#A1A1AA] leading-relaxed">
                    {founderData.designation}
                  </p>
                </div>

                {/* Professional Introduction */}
                <p className="mt-5 text-[15px] text-white/85 leading-[1.75]">
                  {founderData.shortIntroduction}
                </p>

                {/* Experience Highlight Block */}
                <div className="mt-6 rounded-2xl bg-[#08090C]/90 border border-white/10 hover:border-[#FF8A00]/35 p-5 transition-colors duration-300">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#FF8A00]/12 border border-[#FF8A00]/30 flex items-center justify-center shrink-0 mt-0.5">
                      <Briefcase className="w-4 h-4 text-[#FF8A00]" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FF8A00]">
                        Experience
                      </h4>
                      <p className="mt-1.5 text-sm text-[#D4D4D8] leading-relaxed">
                        {founderData.experienceSummary}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Areas of Expertise */}
                <div className="mt-7">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FF8A00] mb-3.5">
                    Areas of Expertise
                  </h4>
                  <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {founderData.areasOfExpertise.map((item) => (
                      <StaggerItem key={item.title} className="h-full">
                        <div className="group h-full flex items-center gap-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-[#FF8A00]/45 px-4 py-3.5 transition-all duration-300 hover:-translate-y-0.5">
                          <div className="w-9 h-9 rounded-lg bg-[#FF8A00]/12 border border-[#FF8A00]/25 group-hover:border-[#FF8A00]/50 flex items-center justify-center shrink-0 transition-colors">
                            <ExpertiseIcon icon={item.icon} />
                          </div>
                          <span className="text-sm font-medium text-white/90 group-hover:text-white leading-snug transition-colors">
                            {item.title}
                          </span>
                        </div>
                      </StaggerItem>
                    ))}
                  </StaggerGrid>
                </div>

                {/* Primary CTA */}
                <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-4">
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#08090C] bg-[#FF8A00] hover:bg-[#FFA02E] rounded-xl transition-all duration-200 hover:shadow-[0_0_24px_rgba(255,138,0,0.4)] whitespace-nowrap"
                  >
                    Book an Admission Counselling Enquiry
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
