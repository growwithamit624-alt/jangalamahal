import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  Cpu,
  Globe,
  Laptop,
  MapPin,
  Megaphone,
  Target,
  Users,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { SafeImage } from '../components/SafeImage';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { FinalEnquiryCta } from '../components/FinalEnquiryCta';
import { Reveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { usePageMeta } from '../hooks/usePageMeta';

const learningAreas = [
  {
    title: 'Computer Education',
    description:
      'Essential computing fundamentals, operating systems, office productivity, and confident digital navigation.',
    icon: Laptop,
  },
  {
    title: 'Artificial Intelligence (AI)',
    description:
      'Accessible introduction to modern AI systems, practical productivity tools, and thoughtful verification habits.',
    icon: Cpu,
  },
  {
    title: 'Digital Skills',
    description:
      'Everyday online literacy, structured documentation, cloud file organization, and safe digital participation.',
    icon: Globe,
  },
  {
    title: 'Digital Marketing',
    description:
      'Structured understanding of online audiences, content planning, search fundamentals, and digital channels.',
    icon: Megaphone,
  },
  {
    title: 'Modern Technology',
    description:
      'Forward-looking exposure to how contemporary digital platforms work together across study, work, and daily life.',
    icon: Compass,
  },
];

const audienceGroups = [
  'School students developing early computer and digital literacy',
  'Higher Secondary students preparing for modern academic requirements',
  'College students strengthening practical computer and AI fluency',
  'College graduates seeking structured modern technology skills',
  'Complete beginners starting computer learning from step one',
  'Adults eager to understand and use modern digital technology independently',
];

export function AboutPage() {
  usePageMeta({
    title: 'About Us | Jangalmahal Digital Academy — Computer Education in Jhargram',
    description:
      'Learn about Jangalmahal Digital Academy (JDA), a modern Computer and AI Education Institute in Jhargram serving students and learners across the Jangalmahal region.',
  });

  return (
    <div>
      <PageHeroBanner
        kicker="About Jangalmahal Digital Academy"
        title={
          <>
            Modern Computer &amp; <span className="text-[#FF8A00]">AI Education</span> for
            Jhargram and Jangalmahal
          </>
        }
        bengaliSlogan={siteConfig.sloganBn}
        subtitle="Jangalmahal Digital Academy (JDA) is a modern Computer and AI Education Institute in Jhargram, West Bengal—built to offer clear, structured, and forward-looking technology education rather than routine coaching."
      />

      {/* Academy Introduction + Visual */}
      <section className="bg-white py-20 lg:py-24 border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#FF8A00]">
                Who We Are
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111318] leading-[1.16]">
                A New Standard for Technology Learning in Jhargram
              </h2>
              <p className="text-[15px] sm:text-base text-[#52525B] leading-relaxed">
                Technology is evolving rapidly, yet quality computer education often remains locked
                in outdated teaching patterns. Jangalmahal Digital Academy was created to bring a
                calm, contemporary, and structured educational standard directly to learners in
                Jhargram and surrounding communities.
              </p>
              <p className="text-[15px] sm:text-base text-[#52525B] leading-relaxed">
                We focus strictly on meaningful education: helping learners understand how
                computers, Artificial Intelligence, and digital platforms work so they can apply
                those skills independently across academics, personal goals, and evolving work
                environments.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-neutral-200 bg-[#F5F6F8] aspect-[4/3] group">
                <SafeImage
                  src={siteConfig.visuals.aboutWorkstation}
                  alt="Organized modern computer learning workstation representing JDA academic precision"
                  fallbackTitle="Structured Technology Learning Environment"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Vision & Mission — Obsidian Cards */}
      <section className="bg-[#111318] text-white py-20 lg:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <StaggerItem>
              <div className="h-full bg-[#08090C] border border-white/10 rounded-2xl p-8 sm:p-10">
                <div className="w-12 h-12 rounded-xl bg-[#FF8A00]/12 border border-[#FF8A00]/35 text-[#FF8A00] flex items-center justify-center mb-6">
                  <Target className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="text-2xl font-bold text-white tracking-tight">Our Vision</h2>
                <p className="mt-4 text-[15px] text-[#A1A1AA] leading-relaxed">
                  To make high-quality, modern computer and Artificial Intelligence education
                  genuinely accessible across Jhargram and the wider Jangalmahal region—bridging
                  the regional gap in contemporary digital literacy with clarity, integrity, and
                  steady guidance.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="h-full bg-[#08090C] border border-white/10 rounded-2xl p-8 sm:p-10">
                <div className="w-12 h-12 rounded-xl bg-[#FF8A00]/12 border border-[#FF8A00]/35 text-[#FF8A00] flex items-center justify-center mb-6">
                  <Compass className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="text-2xl font-bold text-white tracking-tight">Our Mission</h2>
                <p className="mt-4 text-[15px] text-[#A1A1AA] leading-relaxed">
                  To deliver structured learning programs that combine foundational computer
                  competence with practical AI and digital skills—supporting beginners, students,
                  and adult learners through patient instruction and hands-on practice.
                </p>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* Educational Philosophy */}
      <section className="bg-white py-20 lg:py-24 border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#FF8A00] mb-3">
              Educational Philosophy
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111318]">
              How We Approach Technology Education
            </h2>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StaggerItem>
              <div className="space-y-3 border-t-2 border-[#111318] pt-6">
                <p className="text-xs font-semibold text-[#FF8A00] tabular-nums">01</p>
                <h3 className="text-lg font-bold text-[#111318]">
                  Education Over Shortcut Hype
                </h3>
                <p className="text-sm text-[#52525B] leading-relaxed">
                  We do not make exaggerated income or placement promises. We focus on deep,
                  transferable computer and AI literacy that serves learners across any academic or
                  professional path they choose.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="space-y-3 border-t-2 border-[#111318] pt-6">
                <p className="text-xs font-semibold text-[#FF8A00] tabular-nums">02</p>
                <h3 className="text-lg font-bold text-[#111318]">Step-by-Step Accessibility</h3>
                <p className="text-sm text-[#52525B] leading-relaxed">
                  Whether a learner is touching a computer for the first time or exploring AI tools
                  for college and work, lessons are paced clearly so foundations are never skipped.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="space-y-3 border-t-2 border-[#111318] pt-6">
                <p className="text-xs font-semibold text-[#FF8A00] tabular-nums">03</p>
                <h3 className="text-lg font-bold text-[#111318]">
                  Practical Fluency &amp; Critical Thinking
                </h3>
                <p className="text-sm text-[#52525B] leading-relaxed">
                  Students practice actively on real digital tasks and learn how to evaluate AI
                  outputs responsibly rather than relying blindly on automation.
                </p>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* Core Learning Areas */}
      <section className="bg-[#F5F6F8] py-20 lg:py-24 border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#FF8A00] mb-3">
                Core Learning Areas
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111318]">
                What Learners Explore at JDA
              </h2>
            </div>
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#111318] hover:text-[#FF8A00] transition-colors whitespace-nowrap"
            >
              Browse All Four Courses
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {learningAreas.map((area) => {
              const Icon = area.icon;
              return (
                <StaggerItem key={area.title} className="h-full">
                  <div className="h-full bg-white border border-neutral-200 hover:border-[#111318]/30 rounded-2xl p-7 transition-colors">
                    <div className="w-11 h-11 rounded-xl bg-[#111318] text-[#FF8A00] flex items-center justify-center mb-5">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold text-[#111318]">{area.title}</h3>
                    <p className="mt-2.5 text-sm text-[#52525B] leading-relaxed">
                      {area.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Location, Service Area & Audience */}
      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <Reveal className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#FF8A00]">
                <MapPin className="w-4 h-4" aria-hidden="true" />
                Location &amp; Service Area
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-[#111318]">
                Serving Jhargram and the Wider Jangalmahal Region
              </h2>
              <p className="text-[15px] text-[#52525B] leading-relaxed">
                Based in <strong className="text-[#111318]">Jhargram, West Bengal, India</strong>,
                Jangalmahal Digital Academy is dedicated to serving students and learners across
                Jhargram town and nearby blocks throughout the Jangalmahal region.
              </p>
              <div className="bg-[#111318] text-white rounded-2xl p-6 space-y-2.5 text-sm">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#FF8A00]">
                  Academy Address &amp; Hours
                </p>
                <p className="text-white/95 font-medium">{siteConfig.contact.addressLine1}</p>
                <p className="text-[#A1A1AA]">{siteConfig.contact.addressLine2}</p>
                <div className="pt-2 flex flex-wrap gap-x-5 gap-y-1.5 text-xs">
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="text-white hover:text-[#FF8A00] transition-colors font-medium"
                  >
                    Phone: {siteConfig.contact.phoneDisplay}
                  </a>
                  <a
                    href={siteConfig.contact.emailHref}
                    className="text-[#A1A1AA] hover:text-[#FF8A00] transition-colors"
                  >
                    {siteConfig.contact.emailDisplay}
                  </a>
                </div>
                <p className="text-xs text-[#A1A1AA]">
                  Opening Hours: {siteConfig.contact.officeHours} ·{' '}
                  <a
                    href={siteConfig.contact.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#FF8A00] hover:underline font-medium"
                  >
                    Open in Google Maps
                  </a>
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#FF8A00]">
                <Users className="w-4 h-4" aria-hidden="true" />
                Who Can Learn With Us
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-[#111318]">
                Open to Learners Across Stages
              </h2>
              <ul className="space-y-3 pt-1">
                {audienceGroups.map((group) => (
                  <li
                    key={group}
                    className="flex items-start gap-3 text-[15px] text-[#111318]/85 pb-3 border-b border-neutral-100 last:border-none"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#FF8A00] mt-2 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{group}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <FinalEnquiryCta />
    </div>
  );
}
