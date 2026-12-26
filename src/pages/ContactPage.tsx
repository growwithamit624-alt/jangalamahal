import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowUpRight,
  Bell,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { courseInterestOptions } from '../data/courses';
import { getWhatsAppUrl, siteConfig } from '../data/siteConfig';
import { isFirebaseConfigured } from '../lib/firebase';
import { createEnquiryRecord } from '../lib/adminFirestore';
import { DISTRICT_OPTIONS } from '../types/admin';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { Reveal } from '../components/MotionPrimitives';
import { usePageMeta } from '../hooks/usePageMeta';

interface EnquiryFormState {
  studentName: string;
  guardianName: string;
  mobileNumber: string;
  whatsappNumber: string;
  sameAsMobile: boolean;
  email: string;
  courseInterested: string;
  district: string;
  educationalQualification: string;
  message: string;
}

interface FormErrors {
  studentName?: string;
  guardianName?: string;
  mobileNumber?: string;
  whatsappNumber?: string;
  email?: string;
  courseInterested?: string;
  district?: string;
  educationalQualification?: string;
  message?: string;
}

const MOBILE_REGEX = /^[0-9+\-\s]{10,15}$/;
const OPTIONAL_MOBILE_REGEX = /^$|^[0-9+\-\s]{10,15}$/;
const EMAIL_REGEX = /^$|^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const NOTIFY_SUFFIX = ' (Notify on Launch)';
const DEFAULT_NOTIFY_OPTION =
  courseInterestOptions.find((opt) => opt.endsWith(NOTIFY_SUFFIX)) ||
  'Agentic AI (Notify on Launch)';
const DUPLICATE_WINDOW_MS = 90_000;

function stripNotifySuffix(option: string): string {
  return option.endsWith(NOTIFY_SUFFIX) ? option.slice(0, -NOTIFY_SUFFIX.length) : option;
}

export function ContactPage() {
  usePageMeta({
    title: 'Admission & Contact | Jangalmahal Digital Academy, Jhargram',
    description:
      'Contact Jangalmahal Digital Academy at Bachurdoba (Near Jolsha Lodge), Jhargram. Call 7001189925 or submit an online admission enquiry for Computer, AI, and Digital Marketing courses.',
  });

  const [searchParams] = useSearchParams();
  const preselectedCourse = searchParams.get('course') || '';
  const modeParam = searchParams.get('mode') || '';

  const resolvedInitialCourse = courseInterestOptions.includes(preselectedCourse)
    ? preselectedCourse
    : modeParam === 'notify'
      ? DEFAULT_NOTIFY_OPTION
      : courseInterestOptions[0];

  const [formData, setFormData] = useState<EnquiryFormState>({
    studentName: '',
    guardianName: '',
    mobileNumber: '',
    whatsappNumber: '',
    sameAsMobile: true,
    email: '',
    courseInterested: resolvedInitialCourse,
    district: 'Jhargram',
    educationalQualification: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const inFlightRef = useRef(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRefId, setSubmittedRefId] = useState<string | null>(null);
  const [submittedNotifyCourse, setSubmittedNotifyCourse] = useState<string | null>(null);

  const isNotifyMode =
    modeParam === 'notify' || formData.courseInterested.endsWith(NOTIFY_SUFFIX);
  const activeNotifyCourseName = formData.courseInterested.endsWith(NOTIFY_SUFFIX)
    ? stripNotifySuffix(formData.courseInterested)
    : 'this upcoming program';

  useEffect(() => {
    if (preselectedCourse && courseInterestOptions.includes(preselectedCourse)) {
      setFormData((prev) => ({ ...prev, courseInterested: preselectedCourse }));
    } else if (modeParam === 'notify') {
      setFormData((prev) => ({ ...prev, courseInterested: DEFAULT_NOTIFY_OPTION }));
    }
  }, [preselectedCourse, modeParam]);

  const validateForm = (data: EnquiryFormState): FormErrors => {
    const nextErrors: FormErrors = {};
    const studentName = data.studentName.trim();
    const guardianName = data.guardianName.trim();
    const mobile = data.mobileNumber.trim();
    const whatsapp = (data.sameAsMobile ? data.mobileNumber : data.whatsappNumber).trim();
    const email = data.email.trim();
    const district = data.district.trim();
    const qualification = data.educationalQualification.trim();
    const message = data.message.trim();

    if (studentName.length < 2 || studentName.length > 100) {
      nextErrors.studentName = 'Please enter the student name (2 to 100 characters).';
    }
    if (guardianName.length > 100) {
      nextErrors.guardianName = 'Parent / Guardian name must be under 100 characters.';
    }
    if (!MOBILE_REGEX.test(mobile)) {
      nextErrors.mobileNumber = 'Please enter a valid 10 to 15 digit mobile number.';
    }
    if (!OPTIONAL_MOBILE_REGEX.test(whatsapp)) {
      nextErrors.whatsappNumber = 'Please enter a valid 10 to 15 digit WhatsApp number or leave blank.';
    }
    if (email.length > 150 || !EMAIL_REGEX.test(email)) {
      nextErrors.email = 'Please enter a valid email address or leave this field blank.';
    }
    if (!courseInterestOptions.includes(data.courseInterested)) {
      nextErrors.courseInterested = 'Please select a course from the list.';
    }
    if (district.length > 80) {
      nextErrors.district = 'District / location must be 80 characters or fewer.';
    }
    if (qualification.length < 2 || qualification.length > 120) {
      nextErrors.educationalQualification =
        'Please enter current class, degree, or educational background.';
    }
    if (message.length > 1000) {
      nextErrors.message = 'Message must be 1000 characters or fewer.';
    }
    return nextErrors;
  };

  const handleFieldChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const next = { ...prev, [name]: value };
      if (name === 'mobileNumber' && prev.sameAsMobile) {
        next.whatsappNumber = value;
      }
      return next;
    });
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inFlightRef.current || submitting) return;
    setSubmitError(null);

    const validationErrors = validateForm(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (!isFirebaseConfigured) {
      setSubmitError(
        'Enquiry service is currently offline. Please contact Jangalmahal Digital Academy directly on 7001189925 or WhatsApp.'
      );
      return;
    }

    const effectiveWhatsapp = (
      formData.sameAsMobile ? formData.mobileNumber : formData.whatsappNumber
    ).trim();
    const fingerprint = `${formData.mobileNumber.replace(/\D/g, '')}_${formData.courseInterested}`;

    try {
      const prevRaw = sessionStorage.getItem('jda_last_enquiry');
      if (prevRaw) {
        const parsed = JSON.parse(prevRaw) as { key: string; ts: number };
        if (parsed.key === fingerprint && Date.now() - parsed.ts < DUPLICATE_WINDOW_MS) {
          setSubmitError(
            'Your enquiry for this course and mobile number was just received. Please wait a moment before submitting again, or call 7001189925 for immediate assistance.'
          );
          return;
        }
      }
    } catch {
      // Ignore storage restrictions
    }

    inFlightRef.current = true;
    setSubmitting(true);
    const wasNotify = formData.courseInterested.endsWith(NOTIFY_SUFFIX);
    const notifyCourseName = wasNotify ? stripNotifySuffix(formData.courseInterested) : null;
    const enquirySource = wasNotify
      ? 'Launch Notification Form'
      : preselectedCourse
        ? 'Course Enquiry Form'
        : 'Website Admission Form';

    try {
      const enquiryId = await createEnquiryRecord({
        studentName: formData.studentName,
        guardianName: formData.guardianName,
        mobileNumber: formData.mobileNumber,
        whatsappNumber: effectiveWhatsapp,
        email: formData.email,
        courseInterested: formData.courseInterested,
        district: formData.district,
        educationalQualification: formData.educationalQualification,
        message: formData.message,
        source: enquirySource,
        status: 'New Enquiry',
      });

      try {
        sessionStorage.setItem(
          'jda_last_enquiry',
          JSON.stringify({ key: fingerprint, ts: Date.now() })
        );
      } catch {
        // Ignore storage restrictions
      }

      setSubmittedNotifyCourse(notifyCourseName);
      setSubmittedRefId(enquiryId);
      setFormData({
        studentName: '',
        guardianName: '',
        mobileNumber: '',
        whatsappNumber: '',
        sameAsMobile: true,
        email: '',
        courseInterested: courseInterestOptions[0],
        district: 'Jhargram',
        educationalQualification: '',
        message: '',
      });
    } catch {
      setSubmitError(
        'We could not save your enquiry right now due to a connection issue. Please check your internet connection or reach us directly on 7001189925.'
      );
    } finally {
      inFlightRef.current = false;
      setSubmitting(false);
    }
  };

  const whatsappUrl = getWhatsAppUrl();

  return (
    <div>
      <PageHeroBanner
        kicker="Admission & Contact"
        title={
          <>
            Connect With <span className="text-[#FF8A00]">Jangalmahal</span> Digital Academy
          </>
        }
        subtitle="Visit our campus at Bachurdoba (Near Jolsha Lodge), Jhargram, call us directly, or submit an online admission enquiry for Computer, Artificial Intelligence, and Digital Marketing courses."
      />

      {/* Four Verified Contact Blocks */}
      <section
        id="contact-details"
        className="bg-[#0C0E13] border-b border-white/10 py-12 lg:py-16 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* 1. Visit Us */}
            <Reveal className="group rounded-2xl bg-[#111318] border border-white/10 hover:border-[#FF8A00]/45 p-6 flex flex-col justify-between transition-all duration-300">
              <div>
                <div className="w-11 h-11 rounded-xl bg-[#FF8A00]/12 border border-[#FF8A00]/30 flex items-center justify-center mb-5">
                  <MapPin className="w-5 h-5 text-[#FF8A00]" aria-hidden="true" />
                </div>
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#FF8A00]">
                  Visit Us
                </p>
                <p className="mt-2.5 text-sm font-medium text-white leading-relaxed">
                  {siteConfig.contact.addressLine1}
                  <br />
                  {siteConfig.contact.addressLine2}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-white/8">
                <a
                  href={siteConfig.contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF8A00] hover:text-[#FFA02E] transition-colors"
                >
                  Open in Google Maps
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </Reveal>

            {/* 2. Call Us */}
            <Reveal
              delay={0.05}
              className="group rounded-2xl bg-[#111318] border border-white/10 hover:border-[#FF8A00]/45 p-6 flex flex-col justify-between transition-all duration-300"
            >
              <div>
                <div className="w-11 h-11 rounded-xl bg-[#FF8A00]/12 border border-[#FF8A00]/30 flex items-center justify-center mb-5">
                  <Phone className="w-5 h-5 text-[#FF8A00]" aria-hidden="true" />
                </div>
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#FF8A00]">
                  Call Us
                </p>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="mt-2.5 block text-xl font-bold text-white hover:text-[#FF8A00] transition-colors tabular-nums tracking-tight"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
                <p className="mt-1.5 text-xs text-[#A1A1AA]">
                  Direct admission guidance &amp; course enquiries
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-white/8">
                <a
                  href={siteConfig.contact.phoneHref}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/85 hover:text-[#FF8A00] transition-colors"
                >
                  Tap to Call Now
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </Reveal>

            {/* 3. Email Us */}
            <Reveal
              delay={0.1}
              className="group rounded-2xl bg-[#111318] border border-white/10 hover:border-[#FF8A00]/45 p-6 flex flex-col justify-between transition-all duration-300"
            >
              <div>
                <div className="w-11 h-11 rounded-xl bg-[#FF8A00]/12 border border-[#FF8A00]/30 flex items-center justify-center mb-5">
                  <Mail className="w-5 h-5 text-[#FF8A00]" aria-hidden="true" />
                </div>
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#FF8A00]">
                  Email Us
                </p>
                <a
                  href={siteConfig.contact.emailHref}
                  className="mt-2.5 block text-sm font-semibold text-white hover:text-[#FF8A00] transition-colors break-all leading-relaxed"
                >
                  {siteConfig.contact.emailDisplay}
                </a>
                <p className="mt-1.5 text-xs text-[#A1A1AA]">
                  Official academy desk for students &amp; parents
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-white/8">
                <a
                  href={siteConfig.contact.emailHref}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/85 hover:text-[#FF8A00] transition-colors"
                >
                  Send an Email
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </Reveal>

            {/* 4. Opening Hours */}
            <Reveal
              delay={0.15}
              className="group rounded-2xl bg-[#111318] border border-white/10 hover:border-[#FF8A00]/45 p-6 flex flex-col justify-between transition-all duration-300"
            >
              <div>
                <div className="w-11 h-11 rounded-xl bg-[#FF8A00]/12 border border-[#FF8A00]/30 flex items-center justify-center mb-5">
                  <Clock className="w-5 h-5 text-[#FF8A00]" aria-hidden="true" />
                </div>
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#FF8A00]">
                  Opening Hours
                </p>
                <p className="mt-2.5 text-xl font-bold text-white tracking-tight tabular-nums">
                  {siteConfig.contact.officeHours}
                </p>
                <p className="mt-1.5 text-xs text-[#A1A1AA]">
                  Campus visits, counselling &amp; practical sessions
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-white/8">
                <span className="text-xs font-medium text-[#A1A1AA]">
                  Jhargram, West Bengal – {siteConfig.contact.pinCode}
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Enquiry Form + Direct Connect Side Column */}
      <section className="bg-white py-16 lg:py-24 border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Admission / Launch Notification Form */}
            <Reveal className="lg:col-span-7 bg-white border border-neutral-200 rounded-2xl p-6 sm:p-10 shadow-[0_12px_36px_rgba(17,19,24,0.04)]">
              <div className="mb-7">
                {isNotifyMode && (
                  <div className="mb-5 rounded-xl bg-[#111318] text-white border border-[#FF8A00]/40 p-4 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#FF8A00]/15 border border-[#FF8A00]/35 flex items-center justify-center shrink-0 mt-0.5">
                      <Bell className="w-4 h-4 text-[#FF8A00]" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-400">
                        ADMISSION GOING ON — Course Enquiry
                      </p>
                      <p className="mt-1 text-xs text-[#A1A1AA] leading-relaxed">
                        <strong className="text-white">{activeNotifyCourseName}</strong> is planned
                        for an upcoming launch at Jangalmahal Digital Academy. Leave your details
                        below and we will notify you as soon as admissions and batch dates are
                        announced.
                      </p>
                    </div>
                  </div>
                )}

                <h2 className="text-2xl font-bold text-[#111318] tracking-tight">
                  {isNotifyMode
                    ? `Register for ${activeNotifyCourseName} Updates`
                    : 'Admission Enquiry Form'}
                </h2>
                <p className="mt-1.5 text-sm text-[#52525B]">
                  Fields marked with <span className="text-red-600">*</span> are required. Your
                  submission is securely recorded for follow-up by our academic team.
                </p>
              </div>

              {submittedRefId ? (
                <div
                  role="status"
                  className="rounded-2xl bg-emerald-50/75 border border-emerald-200 p-6 sm:p-8 space-y-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-lg font-semibold text-[#111318]">
                        {submittedNotifyCourse
                          ? 'Launch Notification Registered'
                          : 'Enquiry Submitted Successfully'}
                      </h3>
                      <p className="mt-1 text-sm text-[#111318]/80 leading-relaxed">
                        {submittedNotifyCourse
                          ? `Thank you for your interest in ${submittedNotifyCourse} at Jangalmahal Digital Academy. We have saved your request and will notify you when this upcoming course launches.`
                          : 'Thank you for contacting Jangalmahal Digital Academy. Your admission enquiry has been saved and our team will reach out with course details and guidance.'}
                      </p>
                      <p className="mt-3 text-xs font-medium text-[#52525B] tabular-nums">
                        Reference ID:{' '}
                        <span className="font-semibold text-[#111318]">{submittedRefId}</span>
                      </p>
                    </div>
                  </div>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setSubmittedRefId(null)}
                      className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#08090C] bg-[#FF8A00] hover:bg-[#FFA02E] rounded-xl transition-colors cursor-pointer"
                    >
                      Submit Another Enquiry
                    </button>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#111318] bg-white hover:bg-neutral-50 border border-neutral-300 rounded-xl transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#FF8A00]" aria-hidden="true" />
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-xl bg-red-50 border border-red-200 p-4 flex items-start gap-3 text-sm text-red-800"
                    >
                      <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="studentName"
                        className="block text-sm font-medium text-[#111318] mb-1.5"
                      >
                        Student Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="studentName"
                        name="studentName"
                        type="text"
                        required
                        maxLength={100}
                        value={formData.studentName}
                        onChange={handleFieldChange}
                        placeholder="Enter full name"
                        aria-invalid={Boolean(errors.studentName)}
                        className="w-full min-h-[46px] px-3.5 py-2.5 text-sm text-[#111318] bg-white border border-neutral-300 rounded-xl focus:border-[#111318] focus:outline-none transition-colors"
                      />
                      {errors.studentName && (
                        <p className="mt-1.5 text-xs text-red-600">{errors.studentName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="guardianName"
                        className="block text-sm font-medium text-[#111318] mb-1.5"
                      >
                        Parent / Guardian Name
                      </label>
                      <input
                        id="guardianName"
                        name="guardianName"
                        type="text"
                        maxLength={100}
                        value={formData.guardianName}
                        onChange={handleFieldChange}
                        placeholder="Optional for adult learners"
                        aria-invalid={Boolean(errors.guardianName)}
                        className="w-full min-h-[46px] px-3.5 py-2.5 text-sm text-[#111318] bg-white border border-neutral-300 rounded-xl focus:border-[#111318] focus:outline-none transition-colors"
                      />
                      {errors.guardianName && (
                        <p className="mt-1.5 text-xs text-red-600">{errors.guardianName}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="mobileNumber"
                        className="block text-sm font-medium text-[#111318] mb-1.5"
                      >
                        Mobile Number <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="mobileNumber"
                        name="mobileNumber"
                        type="tel"
                        required
                        maxLength={15}
                        value={formData.mobileNumber}
                        onChange={handleFieldChange}
                        placeholder="e.g. 7001189925"
                        aria-invalid={Boolean(errors.mobileNumber)}
                        className="w-full min-h-[46px] px-3.5 py-2.5 text-sm text-[#111318] bg-white border border-neutral-300 rounded-xl focus:border-[#111318] focus:outline-none transition-colors"
                      />
                      {errors.mobileNumber && (
                        <p className="mt-1.5 text-xs text-red-600">{errors.mobileNumber}</p>
                      )}
                    </div>

                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <label
                          htmlFor="whatsappNumber"
                          className="block text-sm font-medium text-[#111318]"
                        >
                          WhatsApp Number
                        </label>
                        <label className="inline-flex items-center gap-1.5 text-xs text-[#52525B] cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={formData.sameAsMobile}
                            onChange={(e) => {
                              const checked = e.target.checked;
                              setFormData((prev) => ({
                                ...prev,
                                sameAsMobile: checked,
                                whatsappNumber: checked ? prev.mobileNumber : prev.whatsappNumber,
                              }));
                            }}
                            className="rounded border-neutral-300 text-[#FF8A00] focus:ring-[#FF8A00]"
                          />
                          Same as mobile
                        </label>
                      </div>
                      <input
                        id="whatsappNumber"
                        name="whatsappNumber"
                        type="tel"
                        maxLength={15}
                        disabled={formData.sameAsMobile}
                        value={
                          formData.sameAsMobile ? formData.mobileNumber : formData.whatsappNumber
                        }
                        onChange={handleFieldChange}
                        placeholder="WhatsApp number (optional)"
                        aria-invalid={Boolean(errors.whatsappNumber)}
                        className="w-full min-h-[46px] px-3.5 py-2.5 text-sm text-[#111318] bg-white disabled:bg-neutral-50 disabled:text-neutral-500 border border-neutral-300 rounded-xl focus:border-[#111318] focus:outline-none transition-colors"
                      />
                      {errors.whatsappNumber && (
                        <p className="mt-1.5 text-xs text-red-600">{errors.whatsappNumber}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-[#111318] mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        maxLength={150}
                        value={formData.email}
                        onChange={handleFieldChange}
                        placeholder="name@example.com (optional)"
                        aria-invalid={Boolean(errors.email)}
                        className="w-full min-h-[46px] px-3.5 py-2.5 text-sm text-[#111318] bg-white border border-neutral-300 rounded-xl focus:border-[#111318] focus:outline-none transition-colors"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="district"
                        className="block text-sm font-medium text-[#111318] mb-1.5"
                      >
                        Location / District
                      </label>
                      <select
                        id="district"
                        name="district"
                        value={formData.district}
                        onChange={handleFieldChange}
                        className="w-full min-h-[46px] px-3.5 py-2.5 text-sm text-[#111318] bg-white border border-neutral-300 rounded-xl focus:border-[#111318] focus:outline-none transition-colors"
                      >
                        {DISTRICT_OPTIONS.map((dist) => (
                          <option key={dist} value={dist}>
                            {dist}
                          </option>
                        ))}
                      </select>
                      {errors.district && (
                        <p className="mt-1.5 text-xs text-red-600">{errors.district}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="courseInterested"
                        className="block text-sm font-medium text-[#111318] mb-1.5"
                      >
                        Course Interested In <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="courseInterested"
                        name="courseInterested"
                        required
                        value={formData.courseInterested}
                        onChange={handleFieldChange}
                        className="w-full min-h-[46px] px-3.5 py-2.5 text-sm text-[#111318] bg-white border border-neutral-300 rounded-xl focus:border-[#111318] focus:outline-none transition-colors"
                      >
                        {courseInterestOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.courseInterested && (
                        <p className="mt-1.5 text-xs text-red-600">{errors.courseInterested}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="educationalQualification"
                        className="block text-sm font-medium text-[#111318] mb-1.5"
                      >
                        Educational Qualification <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="educationalQualification"
                        name="educationalQualification"
                        type="text"
                        required
                        maxLength={120}
                        value={formData.educationalQualification}
                        onChange={handleFieldChange}
                        placeholder="e.g. Class 10, HS, BA/BSc, Graduate"
                        aria-invalid={Boolean(errors.educationalQualification)}
                        className="w-full min-h-[46px] px-3.5 py-2.5 text-sm text-[#111318] bg-white border border-neutral-300 rounded-xl focus:border-[#111318] focus:outline-none transition-colors"
                      />
                      {errors.educationalQualification && (
                        <p className="mt-1.5 text-xs text-red-600">
                          {errors.educationalQualification}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-[#111318] mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      maxLength={1000}
                      value={formData.message}
                      onChange={handleFieldChange}
                      placeholder={
                        isNotifyMode
                          ? `Optional: Share your current background or what you hope to learn when ${activeNotifyCourseName} launches...`
                          : 'Share preferred batch timing, questions about syllabus, or any specific learning goals...'
                      }
                      className="w-full px-3.5 py-3 text-sm text-[#111318] bg-white border border-neutral-300 rounded-xl focus:border-[#111318] focus:outline-none resize-y transition-colors"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-600">{errors.message}</p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#08090C] bg-[#FF8A00] hover:bg-[#FFA02E] disabled:opacity-60 rounded-xl transition-all hover:shadow-[0_0_24px_rgba(255,138,0,0.4)] cursor-pointer whitespace-nowrap"
                    >
                      {submitting && (
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      )}
                      {submitting
                        ? 'Submitting...'
                        : isNotifyMode
                          ? 'Notify Me on Launch'
                          : 'Submit Enquiry'}
                    </button>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#111318] bg-[#F5F6F8] hover:bg-neutral-200/70 border border-neutral-200 rounded-xl transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4 text-[#FF8A00]" aria-hidden="true" />
                      WhatsApp Enquiry
                    </a>
                  </div>
                </form>
              )}
            </Reveal>

            {/* Right Column: Instant WhatsApp + Campus Location Card */}
            <Reveal delay={0.08} className="lg:col-span-5 space-y-6">
              {/* Instant WhatsApp & Phone Desk */}
              <div className="relative overflow-hidden bg-[#111318] text-white border border-white/10 rounded-2xl p-6 sm:p-8">
                <div
                  className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#FF8A00]/14 blur-3xl"
                  aria-hidden="true"
                />
                <div className="relative">
                  <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#FF8A00]">
                    Direct Admission Desk
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-white tracking-tight">
                    Prefer a Quick Conversation?
                  </h3>
                  <p className="mt-2.5 text-sm text-[#A1A1AA] leading-relaxed">
                    Message us directly on WhatsApp or call during academy hours (
                    {siteConfig.contact.officeHours}) for immediate guidance on choosing the right
                    program for school, college, or career growth.
                  </p>

                  <div className="mt-6 flex flex-col gap-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[48px] w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 text-sm font-semibold text-[#08090C] bg-[#FF8A00] hover:bg-[#FFA02E] rounded-xl transition-all hover:shadow-[0_0_24px_rgba(255,138,0,0.35)]"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      Chat on WhatsApp ({siteConfig.contact.phoneDisplay})
                    </a>

                    <a
                      href={siteConfig.contact.phoneHref}
                      className="min-h-[46px] w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 text-sm font-semibold text-white bg-white/6 hover:bg-white/12 border border-white/15 rounded-xl transition-colors"
                    >
                      <Phone className="w-4 h-4 text-[#FF8A00]" aria-hidden="true" />
                      Call {siteConfig.contact.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              {/* Campus Directions Card */}
              <div className="rounded-2xl border border-neutral-200 bg-[#F5F6F8] p-6 sm:p-8">
                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-white border border-neutral-200 flex items-center justify-center shrink-0 shadow-xs">
                    <MapPin className="w-5 h-5 text-[#FF8A00]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#52525B]">
                      Campus Location
                    </p>
                    <h3 className="mt-1 text-base font-bold text-[#111318]">
                      {siteConfig.brandName}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#52525B] leading-relaxed">
                      {siteConfig.contact.addressLine1} {siteConfig.contact.addressLine2}
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-5 border-t border-neutral-200/90 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-xs text-[#52525B]">
                    Open daily <span className="font-semibold text-[#111318]">{siteConfig.contact.officeHours}</span>
                  </p>
                  <a
                    href={siteConfig.contact.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-[#111318] hover:bg-[#08090C] rounded-lg transition-colors whitespace-nowrap"
                  >
                    Find on Google Maps
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#FF8A00]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
