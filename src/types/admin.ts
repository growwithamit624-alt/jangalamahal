import type { Timestamp } from 'firebase/firestore';

export const BOOTSTRAP_ADMIN_EMAIL = 'growwithamit624@gmail.com';

export const ENQUIRY_STATUSES = [
  'New Enquiry',
  'Contacted',
  'Follow-up Required',
  'Interested',
  'Admission Confirmed',
  'Not Interested',
  'Closed',
] as const;

export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];

export type LegacyEnquiryStatus = 'new' | 'contacted' | 'enrolled' | 'closed';

export const DISTRICT_OPTIONS = [
  'Jhargram',
  'Paschim Medinipur',
  'Purba Medinipur',
  'Bankura',
  'Purulia',
  'Hooghly',
  'Howrah',
  'Kolkata',
  'Other',
] as const;

export const ENQUIRY_SOURCES = [
  'Website Admission Form',
  'Launch Notification Form',
  'Course Enquiry Form',
  'Phone / Walk-in (Admin Entry)',
  'WhatsApp Enquiry (Admin Entry)',
] as const;

export interface StatusStyleMeta {
  bg: string;
  text: string;
  border: string;
  dot: string;
}

export const STATUS_BADGE_STYLES: Record<EnquiryStatus, StatusStyleMeta> = {
  'New Enquiry': {
    bg: 'bg-sky-50',
    text: 'text-sky-700',
    border: 'border-sky-200',
    dot: 'bg-sky-500',
  },
  Contacted: {
    bg: 'bg-indigo-50',
    text: 'text-indigo-700',
    border: 'border-indigo-200',
    dot: 'bg-indigo-500',
  },
  'Follow-up Required': {
    bg: 'bg-amber-50',
    text: 'text-amber-800',
    border: 'border-amber-200',
    dot: 'bg-amber-500',
  },
  Interested: {
    bg: 'bg-orange-50',
    text: 'text-orange-700',
    border: 'border-orange-200',
    dot: 'bg-[#FF8A00]',
  },
  'Admission Confirmed': {
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    border: 'border-emerald-200',
    dot: 'bg-emerald-600',
  },
  'Not Interested': {
    bg: 'bg-rose-50',
    text: 'text-rose-700',
    border: 'border-rose-200',
    dot: 'bg-rose-500',
  },
  Closed: {
    bg: 'bg-neutral-100',
    text: 'text-neutral-600',
    border: 'border-neutral-300',
    dot: 'bg-neutral-400',
  },
};

export interface EnquiryRecord {
  id: string;
  studentName: string;
  guardianName: string;
  mobileNumber: string;
  whatsappNumber: string;
  email: string;
  courseInterested: string;
  district: string;
  educationalQualification: string;
  message: string;
  source: string;
  status: EnquiryStatus;
  assignedStaffId: string;
  assignedStaffName: string;
  adminNotes: string;
  followUpDate: string;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

export type ManagedCourseStatus = 'active' | 'coming_soon' | 'archived';

export interface CourseRecord {
  id: string;
  title: string;
  category: string;
  duration: string;
  status: ManagedCourseStatus;
  description: string;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

export interface StaffMemberRecord {
  id: string;
  name: string;
  role: string;
  phone: string;
  email: string;
  active: boolean;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

export interface AdminUserRecord {
  id: string;
  email: string;
  name: string;
  role: 'admin';
  active: boolean;
  createdAt: Timestamp | null;
}

export interface ActivityLogRecord {
  id: string;
  enquiryId: string;
  studentName: string;
  action: string;
  details: string;
  actorUid: string;
  actorEmail: string;
  createdAt: Timestamp | null;
}

export type AdminSectionId =
  | 'dashboard'
  | 'all-enquiries'
  | 'new-enquiries'
  | 'follow-ups'
  | 'admissions'
  | 'payment-overview'
  | 'payment-students'
  | 'payment-emi'
  | 'payment-dues'
  | 'payment-history'
  | 'payment-receipts'
  | 'courses'
  | 'staff'
  | 'reports'
  | 'settings';

export function normalizeEnquiryStatus(raw?: string): EnquiryStatus {
  if (!raw) return 'New Enquiry';
  if ((ENQUIRY_STATUSES as readonly string[]).includes(raw)) {
    return raw as EnquiryStatus;
  }
  switch (raw) {
    case 'new':
      return 'New Enquiry';
    case 'contacted':
      return 'Contacted';
    case 'enrolled':
      return 'Admission Confirmed';
    case 'closed':
      return 'Closed';
    default:
      return 'New Enquiry';
  }
}

export function normalizeEnquiryDoc(id: string, raw: Record<string, unknown>): EnquiryRecord {
  const str = (val: unknown, fallback = ''): string => (typeof val === 'string' ? val : fallback);
  return {
    id,
    studentName: str(raw.studentName),
    guardianName: str(raw.guardianName),
    mobileNumber: str(raw.mobileNumber),
    whatsappNumber: str(raw.whatsappNumber),
    email: str(raw.email),
    courseInterested: str(raw.courseInterested),
    district: str(raw.district),
    educationalQualification: str(raw.educationalQualification),
    message: str(raw.message),
    source: str(raw.source, 'Website Admission Form'),
    status: normalizeEnquiryStatus(str(raw.status)),
    assignedStaffId: str(raw.assignedStaffId),
    assignedStaffName: str(raw.assignedStaffName),
    adminNotes: str(raw.adminNotes),
    followUpDate: str(raw.followUpDate),
    createdAt: (raw.createdAt as Timestamp | null) ?? null,
    updatedAt: (raw.updatedAt as Timestamp | null) ?? (raw.createdAt as Timestamp | null) ?? null,
  };
}

export function formatWhatsAppUrl(
  rawNumber: string,
  studentName?: string,
  courseName?: string
): string | null {
  const digitsOnly = rawNumber.replace(/\D/g, '');
  if (!digitsOnly || digitsOnly.length < 10) return null;
  let normalized = digitsOnly;
  if (digitsOnly.length === 10) {
    normalized = `91${digitsOnly}`;
  } else if (digitsOnly.length === 11 && digitsOnly.startsWith('0')) {
    normalized = `91${digitsOnly.slice(1)}`;
  }
  const message = studentName
    ? `Hello ${studentName}, thank you for enquiring about ${
        courseName || 'our courses'
      } at Jangalmahal Digital Academy, Jhargram. How can we assist you today?`
    : 'Hello from Jangalmahal Digital Academy, Jhargram.';
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}

export function formatTelHref(rawNumber: string): string | null {
  const cleaned = rawNumber.replace(/[^\d+]/g, '');
  if (!cleaned || cleaned.length < 10) return null;
  return `tel:${cleaned}`;
}

export function toDateSafe(ts: Timestamp | null | undefined): Date | null {
  if (!ts) return null;
  if (typeof (ts as { toDate?: () => Date }).toDate === 'function') {
    return ts.toDate();
  }
  return null;
}

export function formatDisplayDate(ts: Timestamp | null | undefined, includeTime = true): string {
  const d = toDateSafe(ts);
  if (!d) return 'Just now';
  return d.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    ...(includeTime
      ? {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }
      : {}),
  });
}

export function formatIsoDateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}
