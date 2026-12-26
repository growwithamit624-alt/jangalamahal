import { Link } from 'react-router-dom';
import { Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { siteConfig } from '../data/siteConfig';
import { ADMISSION_STATUS_LABEL, coursesData } from '../data/courses';

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/courses', label: 'Courses' },
  { to: '/why-jda', label: 'Why Choose JDA' },
  { to: '/contact', label: 'Contact' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      className="relative bg-[#08090C] text-white border-t border-white/10"
    >
      {/* Subtle Top Orange Accent Hairline */}
      <div
        aria-hidden="true"
        className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#FF8A00]/55 to-transparent"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block rounded-md">
              <BrandLogo variant="dark" />
            </Link>
            <p className="font-bengali text-base text-[#FF8A00] font-medium leading-relaxed">
              &ldquo;{siteConfig.sloganBn}&rdquo;
            </p>
            <p className="text-sm text-[#A1A1AA] leading-relaxed max-w-sm">
              A modern Computer &amp; AI Education Institute in Jhargram, West Bengal focused on
              structured digital literacy, Artificial Intelligence, and practical technology
              learning.
            </p>
            <div className="pt-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-white/50 mb-3">
                Social Channels
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {siteConfig.socialLinks.map((social) => (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.name} — ${siteConfig.brandName}`}
                    className="group inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 hover:border-[#FF8A00]/45 text-sm font-medium text-white/90 hover:text-white transition-all duration-200 hover:-translate-y-0.5"
                  >
                    {social.platform === 'facebook' ? (
                      <svg
                        viewBox="0 0 24 24"
                        className="w-5 h-5 shrink-0"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="12" fill="#1877F2" />
                        <path
                          fill="#FFFFFF"
                          d="M16.671 15.469l.533-3.475h-3.334V9.739c0-.951.466-1.878 1.959-1.878h1.516V4.902s-1.376-.235-2.692-.235c-2.747 0-4.542 1.665-4.542 4.68v2.647H7.06v3.475h3.051v8.401a12.1 12.1 0 0 0 3.759 0v-8.401h2.801z"
                        />
                      </svg>
                    ) : (
                      <svg
                        viewBox="0 0 24 24"
                        className="w-5 h-5 shrink-0"
                        aria-hidden="true"
                      >
                        <defs>
                          <radialGradient
                            id="jda-instagram-grad"
                            cx="30%"
                            cy="107%"
                            r="150%"
                          >
                            <stop offset="0%" stopColor="#FDF497" />
                            <stop offset="5%" stopColor="#FDF497" />
                            <stop offset="45%" stopColor="#FD5949" />
                            <stop offset="60%" stopColor="#D6249F" />
                            <stop offset="90%" stopColor="#285AEB" />
                          </radialGradient>
                        </defs>
                        <rect
                          width="24"
                          height="24"
                          rx="6"
                          fill="url(#jda-instagram-grad)"
                        />
                        <rect
                          x="4.5"
                          y="4.5"
                          width="15"
                          height="15"
                          rx="4.2"
                          fill="none"
                          stroke="#FFFFFF"
                          strokeWidth="1.8"
                        />
                        <circle
                          cx="12"
                          cy="12"
                          r="3.5"
                          fill="none"
                          stroke="#FFFFFF"
                          strokeWidth="1.8"
                        />
                        <circle cx="16.4" cy="7.6" r="1.05" fill="#FFFFFF" />
                      </svg>
                    )}
                    <span>{social.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Navigation (Founder & Gallery removed) */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white/50 mb-4">
              Navigation
            </h2>
            <ul className="space-y-3 text-sm">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#A1A1AA] hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* All Six Courses */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white/50 mb-4">
              Learning Programs
            </h2>
            <ul className="space-y-2.5 text-sm">
              {coursesData.map((course) => (
                <li key={course.id}>
                  <Link
                    to={`/courses/${course.slug}`}
                    className="text-[#A1A1AA] hover:text-[#FF8A00] transition-colors leading-snug inline-flex flex-wrap items-center gap-x-2 gap-y-1"
                  >
                    <span>{course.title}</span>
                    <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-[0.06em] bg-emerald-600 text-white whitespace-nowrap shrink-0">
                      {ADMISSION_STATUS_LABEL}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Contact Details */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white/50 mb-4">
              Contact Details
            </h2>
            <ul className="space-y-3.5 text-sm text-[#A1A1AA]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FF8A00] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p>
                    {siteConfig.contact.addressLine1}
                    <br />
                    {siteConfig.contact.addressLine2}
                  </p>
                  <a
                    href={siteConfig.contact.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#FF8A00] hover:underline mt-1"
                  >
                    View on Google Maps
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#FF8A00] shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={siteConfig.contact.phoneHref}
                  className="text-white/90 hover:text-[#FF8A00] transition-colors tabular-nums"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#FF8A00] shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={siteConfig.contact.emailHref}
                  className="hover:text-[#FF8A00] transition-colors break-all"
                >
                  {siteConfig.contact.emailDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#FF8A00] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{siteConfig.contact.officeHours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A1A1AA]/80">
          <p>
            &copy; {currentYear} {siteConfig.brandName} ({siteConfig.shortName}), Jhargram, West
            Bengal. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link
              to="/admin/login"
              className="text-[#A1A1AA]/70 hover:text-[#FF8A00] transition-colors"
            >
              Admin Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
