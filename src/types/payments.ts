import type { Timestamp } from 'firebase/firestore';

export type EnrollmentStatus = 'active' | 'completed' | 'dropped';
export type InstallmentStatus = 'PAID' | 'DUE' | 'OVERDUE' | 'PARTIALLY PAID';
export type PaymentType = 'Registration Fee' | 'Admission Fee' | 'EMI' | 'Other';
export type PaymentMethod = 'Cash' | 'UPI' | 'Bank Transfer' | 'Online' | 'Other';
export type PaymentRecordStatus = 'PAID' | 'PARTIALLY PAID' | 'REVERSED';
export type PaymentAuditEntityType = 'enrollment' | 'installment' | 'payment';

export const PAYMENT_TYPES: readonly PaymentType[] = [
  'Registration Fee',
  'Admission Fee',
  'EMI',
  'Other',
];

export const PAYMENT_METHODS: readonly PaymentMethod[] = [
  'Cash',
  'UPI',
  'Bank Transfer',
  'Online',
  'Other',
];

export interface StudentEnrollmentRecord {
  id: string;
  studentId: string;
  enquiryId: string;
  studentName: string;
  mobileNumber: string;
  whatsappNumber: string;
  email: string;
  courseName: string;
  courseDuration: string;
  enrollmentDate: string;
  totalCourseFee: number;
  registrationFee: number;
  advanceEmiAmount: number;
  advanceEmiCountsAsFirst: boolean;
  totalPayable: number;
  emiCount: number;
  monthlyEmiAmount: number;
  firstEmiDate: string;
  monthlyDueDay: number;
  totalPaid: number;
  registrationPaid: number;
  remainingDue: number;
  lastPaymentDate: string;
  status: EnrollmentStatus;
  notes: string;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

export interface EmiInstallmentRecord {
  id: string;
  studentDocId: string;
  studentId: string;
  studentName: string;
  mobileNumber: string;
  courseName: string;
  installmentNumber: number;
  dueDate: string;
  amount: number;
  paidAmount: number;
  paymentDate: string;
  status: InstallmentStatus;
  notes: string;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

export interface PaymentTransactionRecord {
  id: string;
  receiptNumber: string;
  studentDocId: string;
  studentId: string;
  studentName: string;
  mobileNumber: string;
  courseName: string;
  courseDuration: string;
  paymentType: PaymentType;
  installmentDocId: string;
  installmentNumber: number;
  amount: number;
  totalCourseFee: number;
  previousPaidAmount: number;
  totalPaidAfter: number;
  remainingDueAfter: number;
  paymentDate: string;
  paymentMethod: PaymentMethod;
  transactionRef: string;
  notes: string;
  paymentStatus: PaymentRecordStatus;
  reversalReason: string;
  reversedAt: string;
  reversedByEmail: string;
  recordedByUid: string;
  recordedByEmail: string;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

export interface PaymentAuditLogRecord {
  id: string;
  entityType: PaymentAuditEntityType;
  entityId: string;
  studentDocId: string;
  studentName: string;
  action: string;
  details: string;
  actorUid: string;
  actorEmail: string;
  createdAt: Timestamp | null;
}

export interface GeneratedInstallmentDraft {
  installmentNumber: number;
  dueDate: string;
  amount: number;
  paidAmount: number;
  paymentDate: string;
  status: InstallmentStatus;
  notes: string;
}

export const INSTALLMENT_STATUS_STYLES: Record<
  InstallmentStatus,
  { bg: string; text: string; border: string; dot: string }
> = {
  PAID: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    border: 'border-emerald-200',
    dot: 'bg-emerald-600',
  },
  DUE: {
    bg: 'bg-orange-50',
    text: 'text-orange-700',
    border: 'border-orange-200',
    dot: 'bg-[#FF8A00]',
  },
  OVERDUE: {
    bg: 'bg-rose-50',
    text: 'text-rose-700',
    border: 'border-rose-200',
    dot: 'bg-rose-600',
  },
  'PARTIALLY PAID': {
    bg: 'bg-amber-50',
    text: 'text-amber-800',
    border: 'border-amber-200',
    dot: 'bg-amber-500',
  },
};

export const PAYMENT_STATUS_STYLES: Record<
  PaymentRecordStatus,
  { bg: string; text: string; border: string; dot: string }
> = {
  PAID: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    border: 'border-emerald-200',
    dot: 'bg-emerald-600',
  },
  'PARTIALLY PAID': {
    bg: 'bg-amber-50',
    text: 'text-amber-800',
    border: 'border-amber-200',
    dot: 'bg-amber-500',
  },
  REVERSED: {
    bg: 'bg-neutral-100',
    text: 'text-neutral-600',
    border: 'border-neutral-300',
    dot: 'bg-neutral-500',
  },
};

export function formatINR(amount: number): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: Number.isInteger(safe) ? 0 : 2,
  }).format(safe);
}

export function roundMoney(val: number): number {
  if (!Number.isFinite(val)) return 0;
  return Math.max(0, Math.round(val * 100) / 100);
}

export function getTodayIso(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function formatShortDate(iso: string | null | undefined): string {
  if (!iso || iso.length < 8) return '—';
  const parts = iso.split('-');
  if (parts.length !== 3) return iso;
  const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function addMonthsWithDay(baseIso: string, monthOffset: number, dueDay: number): string {
  const parts = baseIso.split('-');
  const baseYear = Number(parts[0]) || new Date().getFullYear();
  const baseMonth = (Number(parts[1]) || new Date().getMonth() + 1) - 1;
  const clampedTargetDay = Math.min(Math.max(1, Math.round(dueDay)), 31);

  const targetMonthTotal = baseMonth + monthOffset;
  const year = baseYear + Math.floor(targetMonthTotal / 12);
  const month = ((targetMonthTotal % 12) + 12) % 12;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const day = Math.min(clampedTargetDay, daysInMonth);

  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

/**
 * Derives live installment status so OVERDUE is always accurate based on today's date.
 */
export function resolveInstallmentStatus(
  installment: Pick<EmiInstallmentRecord, 'amount' | 'paidAmount' | 'dueDate'>,
  todayIso: string = getTodayIso()
): InstallmentStatus {
  const amt = roundMoney(installment.amount);
  const paid = roundMoney(installment.paidAmount);
  if (paid >= amt - 0.01 && amt > 0) return 'PAID';
  if (paid > 0 && paid < amt - 0.01) {
    return installment.dueDate && installment.dueDate < todayIso ? 'OVERDUE' : 'PARTIALLY PAID';
  }
  if (installment.dueDate && installment.dueDate < todayIso) return 'OVERDUE';
  return 'DUE';
}

/**
 * Generates an accurate EMI schedule matching the academy rules:
 * - If advanceEmiCountsAsFirst is true AND advanceEmiAmount > 0, Installment #1 is the advance EMI
 *   (counted as one of the total `emiCount` installments, NOT an extra installment).
 * - Otherwise all `emiCount` installments are scheduled starting on `firstEmiDate`.
 */
export function buildEmiScheduleDraft(params: {
  totalCourseFee: number;
  registrationFee: number;
  advanceEmiAmount: number;
  advanceEmiCountsAsFirst: boolean;
  emiCount: number;
  monthlyEmiAmount: number;
  enrollmentDate: string;
  firstEmiDate: string;
  monthlyDueDay: number;
  recordAdvanceNow?: boolean;
}): GeneratedInstallmentDraft[] {
  const count = Math.max(0, Math.min(60, Math.round(params.emiCount)));
  if (count === 0) return [];

  const todayIso = getTodayIso();
  const baseCourseAfterReg = roundMoney(Math.max(0, params.totalCourseFee - params.registrationFee));
  const advanceAmt = roundMoney(params.advanceEmiAmount);
  const firstCountsAsInstallment = params.advanceEmiCountsAsFirst && advanceAmt > 0;
  const fallbackDueDay =
    Number(params.firstEmiDate?.split('-')[2]) ||
    Number(params.enrollmentDate?.split('-')[2]) ||
    5;
  const dueDay = params.monthlyDueDay >= 1 && params.monthlyDueDay <= 31 ? params.monthlyDueDay : fallbackDueDay;
  const anchorFirstDate = params.firstEmiDate || addMonthsWithDay(params.enrollmentDate, 1, dueDay);

  const schedule: GeneratedInstallmentDraft[] = [];

  if (firstCountsAsInstallment) {
    const firstAmount = roundMoney(Math.max(advanceAmt, params.monthlyEmiAmount || advanceAmt));
    const isPaid = Boolean(params.recordAdvanceNow && advanceAmt >= firstAmount - 0.01);
    const isPartial = Boolean(params.recordAdvanceNow && advanceAmt > 0 && advanceAmt < firstAmount - 0.01);
    const firstPaid = params.recordAdvanceNow ? Math.min(advanceAmt, firstAmount) : 0;

    schedule.push({
      installmentNumber: 1,
      dueDate: params.enrollmentDate || todayIso,
      amount: firstAmount,
      paidAmount: roundMoney(firstPaid),
      paymentDate: params.recordAdvanceNow ? params.enrollmentDate || todayIso : '',
      status: isPaid
        ? 'PAID'
        : isPartial
          ? 'PARTIALLY PAID'
          : resolveInstallmentStatus(
              { amount: firstAmount, paidAmount: firstPaid, dueDate: params.enrollmentDate || todayIso },
              todayIso
            ),
      notes: 'Advance EMI collected at admission (counts as Installment #1)',
    });

    const remainingCount = count - 1;
    const targetRemainingTotal = roundMoney(Math.max(0, baseCourseAfterReg - firstAmount));
    const suggestedEmi =
      params.monthlyEmiAmount > 0
        ? roundMoney(params.monthlyEmiAmount)
        : remainingCount > 0
          ? roundMoney(targetRemainingTotal / remainingCount)
          : 0;

    let allocated = 0;
    for (let i = 0; i < remainingCount; i += 1) {
      const isLast = i === remainingCount - 1;
      let instAmt = suggestedEmi;
      if (isLast && targetRemainingTotal > 0) {
        const diff = roundMoney(targetRemainingTotal - allocated);
        if (diff > 0) instAmt = diff;
      }
      allocated = roundMoney(allocated + instAmt);
      const dueDate = addMonthsWithDay(anchorFirstDate, i, dueDay);
      schedule.push({
        installmentNumber: i + 2,
        dueDate,
        amount: roundMoney(instAmt),
        paidAmount: 0,
        paymentDate: '',
        status: resolveInstallmentStatus({ amount: instAmt, paidAmount: 0, dueDate }, todayIso),
        notes: '',
      });
    }
  } else {
    const netAfterAdvance = roundMoney(Math.max(0, baseCourseAfterReg - advanceAmt));
    const suggestedEmi =
      params.monthlyEmiAmount > 0
        ? roundMoney(params.monthlyEmiAmount)
        : roundMoney(netAfterAdvance / count);

    let allocated = 0;
    for (let i = 0; i < count; i += 1) {
      const isLast = i === count - 1;
      let instAmt = suggestedEmi;
      if (isLast && netAfterAdvance > 0) {
        const diff = roundMoney(netAfterAdvance - allocated);
        if (diff > 0) instAmt = diff;
      }
      allocated = roundMoney(allocated + instAmt);
      const dueDate = addMonthsWithDay(anchorFirstDate, i, dueDay);
      schedule.push({
        installmentNumber: i + 1,
        dueDate,
        amount: roundMoney(instAmt),
        paidAmount: 0,
        paymentDate: '',
        status: resolveInstallmentStatus({ amount: instAmt, paidAmount: 0, dueDate }, todayIso),
        notes: '',
      });
    }
  }

  return schedule;
}

export function normalizeEnrollmentDoc(
  id: string,
  raw: Record<string, unknown>
): StudentEnrollmentRecord {
  const str = (v: unknown, fb = '') => (typeof v === 'string' ? v : fb);
  const num = (v: unknown, fb = 0) => (typeof v === 'number' && Number.isFinite(v) ? v : fb);
  const statusRaw = str(raw.status, 'active');
  const status: EnrollmentStatus =
    statusRaw === 'completed' || statusRaw === 'dropped' ? statusRaw : 'active';
  return {
    id,
    studentId: str(raw.studentId),
    enquiryId: str(raw.enquiryId),
    studentName: str(raw.studentName),
    mobileNumber: str(raw.mobileNumber),
    whatsappNumber: str(raw.whatsappNumber),
    email: str(raw.email),
    courseName: str(raw.courseName),
    courseDuration: str(raw.courseDuration),
    enrollmentDate: str(raw.enrollmentDate),
    totalCourseFee: num(raw.totalCourseFee),
    registrationFee: num(raw.registrationFee),
    advanceEmiAmount: num(raw.advanceEmiAmount),
    advanceEmiCountsAsFirst: Boolean(raw.advanceEmiCountsAsFirst),
    totalPayable: num(raw.totalPayable),
    emiCount: num(raw.emiCount),
    monthlyEmiAmount: num(raw.monthlyEmiAmount),
    firstEmiDate: str(raw.firstEmiDate),
    monthlyDueDay: num(raw.monthlyDueDay, 5),
    totalPaid: num(raw.totalPaid),
    registrationPaid: num(raw.registrationPaid),
    remainingDue: num(raw.remainingDue),
    lastPaymentDate: str(raw.lastPaymentDate),
    status,
    notes: str(raw.notes),
    createdAt: (raw.createdAt as Timestamp | null) ?? null,
    updatedAt: (raw.updatedAt as Timestamp | null) ?? null,
  };
}

export function normalizeInstallmentDoc(
  id: string,
  raw: Record<string, unknown>
): EmiInstallmentRecord {
  const str = (v: unknown, fb = '') => (typeof v === 'string' ? v : fb);
  const num = (v: unknown, fb = 0) => (typeof v === 'number' && Number.isFinite(v) ? v : fb);
  const stRaw = str(raw.status, 'DUE');
  const status: InstallmentStatus =
    stRaw === 'PAID' || stRaw === 'OVERDUE' || stRaw === 'PARTIALLY PAID' ? stRaw : 'DUE';
  return {
    id,
    studentDocId: str(raw.studentDocId),
    studentId: str(raw.studentId),
    studentName: str(raw.studentName),
    mobileNumber: str(raw.mobileNumber),
    courseName: str(raw.courseName),
    installmentNumber: num(raw.installmentNumber, 1),
    dueDate: str(raw.dueDate),
    amount: num(raw.amount),
    paidAmount: num(raw.paidAmount),
    paymentDate: str(raw.paymentDate),
    status,
    notes: str(raw.notes),
    createdAt: (raw.createdAt as Timestamp | null) ?? null,
    updatedAt: (raw.updatedAt as Timestamp | null) ?? null,
  };
}

export function normalizePaymentDoc(
  id: string,
  raw: Record<string, unknown>
): PaymentTransactionRecord {
  const str = (v: unknown, fb = '') => (typeof v === 'string' ? v : fb);
  const num = (v: unknown, fb = 0) => (typeof v === 'number' && Number.isFinite(v) ? v : fb);
  const ptRaw = str(raw.paymentType, 'EMI');
  const paymentType: PaymentType =
    ptRaw === 'Registration Fee' || ptRaw === 'Admission Fee' || ptRaw === 'Other' ? ptRaw : 'EMI';
  const pmRaw = str(raw.paymentMethod, 'Cash');
  const paymentMethod: PaymentMethod =
    pmRaw === 'UPI' || pmRaw === 'Bank Transfer' || pmRaw === 'Online' || pmRaw === 'Other'
      ? pmRaw
      : 'Cash';
  const psRaw = str(raw.paymentStatus, 'PAID');
  const paymentStatus: PaymentRecordStatus =
    psRaw === 'PARTIALLY PAID' || psRaw === 'REVERSED' ? psRaw : 'PAID';

  return {
    id,
    receiptNumber: str(raw.receiptNumber),
    studentDocId: str(raw.studentDocId),
    studentId: str(raw.studentId),
    studentName: str(raw.studentName),
    mobileNumber: str(raw.mobileNumber),
    courseName: str(raw.courseName),
    courseDuration: str(raw.courseDuration),
    paymentType,
    installmentDocId: str(raw.installmentDocId),
    installmentNumber: num(raw.installmentNumber),
    amount: num(raw.amount),
    totalCourseFee: num(raw.totalCourseFee),
    previousPaidAmount: num(raw.previousPaidAmount),
    totalPaidAfter: num(raw.totalPaidAfter),
    remainingDueAfter: num(raw.remainingDueAfter),
    paymentDate: str(raw.paymentDate),
    paymentMethod,
    transactionRef: str(raw.transactionRef),
    notes: str(raw.notes),
    paymentStatus,
    reversalReason: str(raw.reversalReason),
    reversedAt: str(raw.reversedAt),
    reversedByEmail: str(raw.reversedByEmail),
    recordedByUid: str(raw.recordedByUid),
    recordedByEmail: str(raw.recordedByEmail),
    createdAt: (raw.createdAt as Timestamp | null) ?? null,
    updatedAt: (raw.updatedAt as Timestamp | null) ?? null,
  };
}
