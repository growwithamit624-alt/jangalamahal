import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { MagneticWrapper, Reveal } from './MotionPrimitives';
import { siteConfig } from '../data/siteConfig';

interface FinalEnquiryCtaProps {
  headline?: string;
  description?: string;
}

export function FinalEnquiryCta({
  headline = 'Start Your Learning Journey With JDA.',
  description = 'Explore computer education, AI and modern technology with Jangalmahal Digital Academy.',
}: FinalEnquiryCtaProps) {
  return (
    <section className="relative bg-[#08090C] text-white py-20 lg:py-24 overflow-hidden border-t border-white/10">
      {/* Subtle Ambient Orange Glow Behind Band */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] h-[260px] rounded-full opacity-30"
        style={{
          background: 'radial-gradient(circle, rgba(255,138,0,0.45) 0%, transparent 72%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#FF8A00] via-[#FF8A00] to-[#E67400] text-[#08090C] px-6 py-10 sm:px-12 sm:py-14 lg:px-16 lg:py-16 shadow-[0_24px_64px_rgba(255,138,0,0.18)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-tech-grid-light opacity-50"
            />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#08090C]/75 mb-3">
                  Jangalmahal Digital Academy · Jhargram
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.12] text-[#08090C]">
                  {headline}
                </h2>
                <p className="mt-4 text-base sm:text-lg text-[#08090C]/85 leading-relaxed max-w-xl">
                  {description}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
                <MagneticWrapper strength={0.18} className="w-full sm:w-auto">
                  <Link
                    to="/contact"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 text-sm font-semibold tracking-wide text-white bg-[#08090C] hover:bg-[#111318] rounded-xl transition-all duration-200 hover:shadow-[0_12px_28px_rgba(8,9,12,0.35)] whitespace-nowrap"
                  >
                    ENQUIRE NOW
                    <ArrowRight className="w-4 h-4 text-[#FF8A00]" aria-hidden="true" />
                  </Link>
                </MagneticWrapper>

                <Link
                  to="/contact#contact-details"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-4 text-sm font-semibold tracking-wide text-[#08090C] bg-white hover:bg-[#F5F6F8] rounded-xl transition-colors duration-200 whitespace-nowrap"
                >
                  CONTACT US
                </Link>
              </div>
            </div>

            {/* Verified Admission Contact Strip */}
            <div className="relative z-10 mt-9 pt-6 border-t border-[#08090C]/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs sm:text-[13px] font-medium text-[#08090C]">
              <a
                href={siteConfig.contact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 hover:underline"
              >
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{siteConfig.contact.addressShort}</span>
              </a>
              <a
                href={siteConfig.contact.phoneHref}
                className="flex items-center gap-2 hover:underline tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Call: {siteConfig.contact.phoneDisplay}</span>
              </a>
              <a
                href={siteConfig.contact.emailHref}
                className="flex items-center gap-2 hover:underline break-all"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{siteConfig.contact.emailDisplay}</span>
              </a>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Hours: {siteConfig.contact.officeHours}</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
