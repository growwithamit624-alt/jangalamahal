import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  ShieldCheck,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { CourseCertificateConfig } from '../data/courses';
import { siteConfig } from '../data/siteConfig';
import { SafeImage } from './SafeImage';
import { Reveal } from './MotionPrimitives';

interface CertificateRecognitionSectionProps {
  courseTitle: string;
  duration: string;
  certificate: CourseCertificateConfig;
}

export function CertificateRecognitionSection({
  courseTitle,
  duration,
  certificate,
}: CertificateRecognitionSectionProps) {
  const prefersReduced = useReducedMotion();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  const hasOfficialImage = Boolean(certificate.imageUrl && certificate.imageUrl.trim().length > 0);
  const hasIssuingAuthority = Boolean(certificate.issuingAuthority.trim());
  const hasRecognitionDetails = Boolean(certificate.recognitionDetails.trim());
  const hasVerificationInfo = Boolean(certificate.verificationInfo.trim());
  const hasAnyVerifiedMetadata =
    hasIssuingAuthority || hasRecognitionDetails || hasVerificationInfo;

  useEffect(() => {
    if (!lightboxOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
        setZoomed(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxOpen]);

  return (
    <>
      <section
        id="certificate-recognition"
        aria-labelledby="certificate-recognition-heading"
        className="bg-[#F5F6F8] py-16 lg:py-24 border-b border-neutral-200/80 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-10">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#FF8A00] mb-2.5">
              <span className="h-px w-6 bg-[#FF8A00]" aria-hidden="true" />
              <span>Program Documentation</span>
            </div>
            <h2
              id="certificate-recognition-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111318]"
            >
              Certificate &amp; Recognition
            </h2>
            <p className="mt-2.5 text-sm sm:text-[15px] text-[#52525B] leading-relaxed">
              Explore the certification and recognition details associated with the Jangalmahal
              Digital Academy programs.
            </p>
          </Reveal>

          <Reveal>
            <div className="rounded-3xl bg-white border border-neutral-200 overflow-hidden shadow-[0_16px_44px_rgba(17,19,24,0.05)]">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                {/* Left Column: Dedicated Official Certificate Image Preview Area */}
                <div className="lg:col-span-6 bg-[#0B0D12] p-6 sm:p-8 lg:p-10 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-white/10">
                  {hasOfficialImage ? (
                    <div className="group relative w-full max-w-lg">
                      <button
                        type="button"
                        onClick={() => setLightboxOpen(true)}
                        aria-label={`Open large preview of ${certificate.title}`}
                        className="relative block w-full aspect-[4/3] rounded-2xl overflow-hidden border border-white/15 group-hover:border-[#FF8A00]/60 bg-[#111318] shadow-[0_20px_48px_rgba(0,0,0,0.45)] transition-all duration-300 cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#FF8A00]"
                      >
                        <SafeImage
                          src={certificate.imageUrl}
                          alt={certificate.imageAlt}
                          loading="lazy"
                          className="w-full h-full object-contain bg-[#08090C] transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#08090C]/88 backdrop-blur-md border border-white/15 text-xs font-semibold text-white group-hover:border-[#FF8A00]/60 group-hover:text-[#FF8A00] transition-colors">
                          <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                          Click to Zoom
                        </span>
                      </button>
                    </div>
                  ) : (
                    /* Clean, dignified official certificate preview frame ready for official image upload */
                    <div className="relative w-full max-w-lg aspect-[4/3] rounded-2xl bg-gradient-to-br from-[#14171F] via-[#0E1016] to-[#08090C] border border-white/12 p-6 sm:p-8 flex flex-col items-center justify-center text-center overflow-hidden">
                      {/* Subtle architectural corner markers */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-4 left-4 w-5 h-5 border-t border-l border-[#FF8A00]/55"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-4 right-4 w-5 h-5 border-t border-r border-[#FF8A00]/55"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-4 left-4 w-5 h-5 border-b border-l border-[#FF8A00]/55"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-4 right-4 w-5 h-5 border-b border-r border-[#FF8A00]/55"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-12 right-0 w-44 h-44 rounded-full bg-[#FF8A00]/10 blur-3xl"
                      />

                      <div className="relative z-10 flex flex-col items-center max-w-sm">
                        <div className="w-14 h-14 rounded-2xl bg-[#FF8A00]/12 border border-[#FF8A00]/35 flex items-center justify-center mb-4">
                          <Award className="w-7 h-7 text-[#FF8A00]" aria-hidden="true" />
                        </div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FF8A00]">
                          {siteConfig.brandName}
                        </p>
                        <p className="mt-2 text-base sm:text-lg font-bold text-white leading-snug">
                          {certificate.title}
                        </p>
                        <p className="mt-2.5 text-xs text-[#A1A1AA] leading-relaxed">
                          Official sample certificate visual will appear here once finalized and
                          published by the academy.
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Right Column: Verified Certificate Information */}
                <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
                  <div className="space-y-5">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF8A00] mb-1.5">
                        Certification Overview
                      </p>
                      <h3 className="text-xl sm:text-2xl font-bold text-[#111318] tracking-tight">
                        {certificate.title}
                      </h3>
                    </div>

                    <p className="text-sm sm:text-[15px] text-[#52525B] leading-relaxed">
                      {certificate.publicSummary}
                    </p>

                    {/* Structured Key Metadata (only verified fields published) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                      <div className="rounded-xl bg-[#F5F6F8] border border-neutral-200/90 p-4">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#52525B]">
                          Program
                        </p>
                        <p className="mt-1 text-sm font-semibold text-[#111318]">{courseTitle}</p>
                      </div>

                      <div className="rounded-xl bg-[#F5F6F8] border border-neutral-200/90 p-4">
                        <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#52525B]">
                          <Clock className="w-3.5 h-3.5 text-[#FF8A00]" aria-hidden="true" />
                          <span>Course Duration</span>
                        </div>
                        <p className="mt-1 text-sm font-semibold text-[#111318]">{duration}</p>
                      </div>

                      {hasIssuingAuthority && (
                        <div className="rounded-xl bg-[#F5F6F8] border border-neutral-200/90 p-4 sm:col-span-2">
                          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#52525B]">
                            <Award className="w-3.5 h-3.5 text-[#FF8A00]" aria-hidden="true" />
                            <span>Issuing Authority</span>
                          </div>
                          <p className="mt-1 text-sm font-semibold text-[#111318]">
                            {certificate.issuingAuthority}
                          </p>
                        </div>
                      )}

                      {hasRecognitionDetails && (
                        <div className="rounded-xl bg-[#F5F6F8] border border-neutral-200/90 p-4 sm:col-span-2">
                          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#52525B]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#FF8A00]" aria-hidden="true" />
                            <span>Recognition Details</span>
                          </div>
                          <p className="mt-1 text-sm text-[#111318] leading-relaxed">
                            {certificate.recognitionDetails}
                          </p>
                        </div>
                      )}

                      {hasVerificationInfo && (
                        <div className="rounded-xl bg-[#F5F6F8] border border-neutral-200/90 p-4 sm:col-span-2">
                          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#52525B]">
                            <ShieldCheck className="w-3.5 h-3.5 text-[#FF8A00]" aria-hidden="true" />
                            <span>Verification Information</span>
                          </div>
                          <p className="mt-1 text-sm text-[#111318] leading-relaxed">
                            {certificate.verificationInfo}
                          </p>
                        </div>
                      )}
                    </div>

                    {!hasAnyVerifiedMetadata && (
                      <div className="rounded-xl bg-[#111318]/[0.03] border border-neutral-200 p-4 text-xs sm:text-[13px] text-[#52525B] leading-relaxed">
                        Verified certification specifics and official documentation details are
                        shared transparently during campus visit or admission counselling at{' '}
                        <span className="font-semibold text-[#111318]">{siteConfig.brandName}</span>.
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-neutral-200 flex flex-wrap items-center gap-3">
                    <Link
                      to={`/contact?course=${encodeURIComponent(courseTitle)}`}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold text-[#08090C] bg-[#FF8A00] hover:bg-[#FFA02E] rounded-xl transition-colors whitespace-nowrap"
                    >
                      Enquire About Certification
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>

                    {hasOfficialImage && (
                      <button
                        type="button"
                        onClick={() => setLightboxOpen(true)}
                        className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold text-[#111318] bg-[#F5F6F8] hover:bg-neutral-200/70 border border-neutral-200 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <ZoomIn className="w-4 h-4 text-[#FF8A00]" aria-hidden="true" />
                        Preview Certificate
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Lightbox / Zoom Modal for Official Certificate Image */}
      <AnimatePresence>
        {lightboxOpen && hasOfficialImage && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${certificate.title} preview`}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => {
              setLightboxOpen(false);
              setZoomed(false);
            }}
            className="fixed inset-0 z-50 bg-[#08090C]/92 backdrop-blur-xl flex flex-col items-center justify-center p-4 sm:p-8"
          >
            {/* Lightbox Controls */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl flex items-center justify-between gap-4 mb-4"
            >
              <p className="text-sm font-semibold text-white truncate">{certificate.title}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setZoomed((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-white/10 hover:bg-white/18 border border-white/15 rounded-lg transition-colors cursor-pointer"
                >
                  {zoomed ? (
                    <>
                      <ZoomOut className="w-4 h-4 text-[#FF8A00]" aria-hidden="true" />
                      Reset Zoom
                    </>
                  ) : (
                    <>
                      <ZoomIn className="w-4 h-4 text-[#FF8A00]" aria-hidden="true" />
                      Zoom In
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLightboxOpen(false);
                    setZoomed(false);
                  }}
                  aria-label="Close certificate preview"
                  className="inline-flex items-center justify-center w-9 h-9 text-white bg-white/10 hover:bg-[#FF8A00] hover:text-[#08090C] border border-white/15 rounded-lg transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Image Viewport */}
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={prefersReduced ? false : { scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-5xl max-h-[82vh] overflow-auto rounded-2xl border border-white/15 bg-[#111318] p-2 sm:p-4 flex items-center justify-center"
            >
              <img
                src={certificate.imageUrl}
                alt={certificate.imageAlt}
                onClick={() => setZoomed((prev) => !prev)}
                className={`max-w-full rounded-xl transition-transform duration-300 cursor-zoom-in ${
                  zoomed ? 'scale-150 origin-center cursor-zoom-out' : 'max-h-[76vh] object-contain'
                }`}
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
