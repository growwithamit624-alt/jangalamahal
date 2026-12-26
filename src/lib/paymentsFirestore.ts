import {
  doc,
  serverTimestamp,
  updateDoc,
  writeBatch,
  setDoc,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';
import { type ActorIdentity, generateRecordId } from './adminFirestore';
import {
  type EmiInstallmentRecord,
  type EnrollmentStatus,
  type PaymentAuditEntityType,
  type PaymentMethod,
  type PaymentRecordStatus,
  type PaymentTransactionRecord,
  type PaymentType,
  type StudentEnrollmentRecord,
  buildEmiScheduleDraft,
  getTodayIso,
  resolveInstallmentStatus,
  roundMoney,
} from '../types/payments';

/**
 * Generates a unique human-readable Student ID: e.g., JDA-2026-0001
 */
export function generateStudentId(existing: StudentEnrollmentRecord[]): string {
  const year = new Date().getFullYear();
  const prefix = `JDA-${year}-`;
  let maxSeq = 0;
  for (const s of existing) {
    if (s.studentId.startsWith(prefix)) {
      const seq = Number.parseInt(s.studentId.slice(prefix.length), 10);
      if (Number.isFinite(seq) && seq > maxSeq) maxSeq = seq;
    }
  }
  return `${prefix}${String(maxSeq + 1).padStart(4, '0')}`;
}

/**
 * Generates a unique human-readable Receipt Number: e.g., JDA-RCP-202612-0001
 */
export function generateReceiptNumber(existingPayments: PaymentTransactionRecord[]): string {
  const now = new Date();
  const ym = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}`;
  const prefix = `JDA-RCP-${ym}-`;
  let maxSeq = 0;
  for (const p of existingPayments) {
    if (p.receiptNumber.startsWith(prefix)) {
      const seq = Number.parseInt(p.receiptNumber.slice(prefix.length), 10);
      if (Number.isFinite(seq) && seq > maxSeq) maxSeq = seq;
    }
  }
  return `${prefix}${String(maxSeq + 1).padStart(4, '0')}`;
}

function addAuditLogToBatch(
  batch: ReturnType<typeof writeBatch>,
  params: {
    entityType: PaymentAuditEntityType;
    entityId: string;
    studentDocId: string;
    studentName: string;
    action: string;
    details: string;
    actor: ActorIdentity;
  }
): void {
  const logId = generateRecordId('pal');
  batch.set(doc(db, 'payment_audit_logs', logId), {
    entityType: params.entityType,
    entityId: params.entityId.slice(0, 128),
    studentDocId: params.studentDocId.slice(0, 128),
    studentName: params.studentName.trim().slice(0, 100) || 'Student',
    action: params.action.trim().slice(0, 80),
    details: params.details.trim().slice(0, 500),
    actorUid: params.actor.uid,
    actorEmail: params.actor.email.trim().slice(0, 150),
    createdAt: serverTimestamp(),
  });
}

export interface CreateEnrollmentInput {
  enquiryId?: string;
  studentName: string;
  mobileNumber: string;
  whatsappNumber?: string;
  email?: string;
  courseName: string;
  courseDuration: string;
  enrollmentDate: string;
  totalCourseFee: number;
  registrationFee: number;
  advanceEmiAmount: number;
  advanceEmiCountsAsFirst: boolean;
  emiCount: number;
  monthlyEmiAmount: number;
  firstEmiDate: string;
  monthlyDueDay: number;
  collectRegFeeNow: boolean;
  collectAdvanceEmiNow: boolean;
  initialPaymentMethod: PaymentMethod;
  initialTransactionRef?: string;
  notes?: string;
}

/**
 * Atomically creates a Student Payment Profile, auto-generates EMI Installments,
 * optionally records initial Registration Fee & Advance EMI payment receipts,
 * and logs an immutable audit entry.
 */
export async function createStudentEnrollmentWithPlan(
  input: CreateEnrollmentInput,
  existingEnrollments: StudentEnrollmentRecord[],
  existingPayments: PaymentTransactionRecord[],
  actor: ActorIdentity
): Promise<{
  studentDocId: string;
  studentId: string;
  createdReceipts: PaymentTransactionRecord[];
}> {
  const studentDocId = generateRecordId('stu');
  const studentId = generateStudentId(existingEnrollments);
  const totalCourseFee = roundMoney(input.totalCourseFee);
  const registrationFee = roundMoney(input.registrationFee);
  const advanceEmiAmount = roundMoney(input.advanceEmiAmount);
  const totalPayable = totalCourseFee;
  const regCollected = input.collectRegFeeNow && registrationFee > 0 ? registrationFee : 0;
  const advCollected = input.collectAdvanceEmiNow && advanceEmiAmount > 0 ? advanceEmiAmount : 0;
  const totalPaid = roundMoney(Math.min(totalPayable, regCollected + advCollected));
  const remainingDue = roundMoney(Math.max(0, totalPayable - totalPaid));
  const enrollmentStatus: EnrollmentStatus = remainingDue <= 0.01 && totalPayable > 0 ? 'completed' : 'active';
  const lastPaymentDate = totalPaid > 0 ? input.enrollmentDate : '';

  const installmentsDraft = buildEmiScheduleDraft({
    totalCourseFee,
    registrationFee,
    advanceEmiAmount,
    advanceEmiCountsAsFirst: input.advanceEmiCountsAsFirst,
    emiCount: input.emiCount,
    monthlyEmiAmount: input.monthlyEmiAmount,
    enrollmentDate: input.enrollmentDate,
    firstEmiDate: input.firstEmiDate,
    monthlyDueDay: input.monthlyDueDay,
    recordAdvanceNow: input.collectAdvanceEmiNow && advanceEmiAmount > 0,
  });

  const batch = writeBatch(db);

  batch.set(doc(db, 'student_enrollments', studentDocId), {
    studentId,
    enquiryId: (input.enquiryId ?? '').trim().slice(0, 128),
    studentName: input.studentName.trim().slice(0, 100),
    mobileNumber: input.mobileNumber.trim().slice(0, 15),
    whatsappNumber: (input.whatsappNumber ?? '').trim().slice(0, 15),
    email: (input.email ?? '').trim().slice(0, 150),
    courseName: input.courseName.trim().slice(0, 120),
    courseDuration: input.courseDuration.trim().slice(0, 60),
    enrollmentDate: input.enrollmentDate,
    totalCourseFee,
    registrationFee,
    advanceEmiAmount,
    advanceEmiCountsAsFirst: Boolean(input.advanceEmiCountsAsFirst),
    totalPayable,
    emiCount: Math.max(0, Math.min(60, Math.round(input.emiCount))),
    monthlyEmiAmount: roundMoney(input.monthlyEmiAmount),
    firstEmiDate: input.firstEmiDate || '',
    monthlyDueDay: Math.min(31, Math.max(1, Math.round(input.monthlyDueDay || 5))),
    totalPaid,
    registrationPaid: regCollected,
    remainingDue,
    lastPaymentDate,
    status: enrollmentStatus,
    notes: (input.notes ?? '').trim().slice(0, 1000),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  let firstInstallmentDocId = '';
  installmentsDraft.forEach((draft) => {
    const instId = generateRecordId(`emi${draft.installmentNumber}`);
    if (draft.installmentNumber === 1) firstInstallmentDocId = instId;
    batch.set(doc(db, 'emi_installments', instId), {
      studentDocId,
      studentId,
      studentName: input.studentName.trim().slice(0, 100),
      mobileNumber: input.mobileNumber.trim().slice(0, 15),
      courseName: input.courseName.trim().slice(0, 120),
      installmentNumber: draft.installmentNumber,
      dueDate: draft.dueDate,
      amount: draft.amount,
      paidAmount: draft.paidAmount,
      paymentDate: draft.paymentDate,
      status: draft.status,
      notes: draft.notes.slice(0, 500),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  });

  const createdReceipts: PaymentTransactionRecord[] = [];
  let runningPaid = 0;
  let tempPayments = [...existingPayments];

  if (regCollected > 0) {
    const payId = generateRecordId('pay');
    const receiptNumber = generateReceiptNumber(tempPayments);
    const prevPaid = runningPaid;
    runningPaid = roundMoney(runningPaid + regCollected);
    const remAfter = roundMoney(Math.max(0, totalPayable - runningPaid));
    const paymentStatus: PaymentRecordStatus = remAfter <= 0.01 ? 'PAID' : 'PARTIALLY PAID';

    const rec = {
      receiptNumber,
      studentDocId,
      studentId,
      studentName: input.studentName.trim().slice(0, 100),
      mobileNumber: input.mobileNumber.trim().slice(0, 15),
      courseName: input.courseName.trim().slice(0, 120),
      courseDuration: input.courseDuration.trim().slice(0, 60),
      paymentType: 'Registration Fee' as PaymentType,
      installmentDocId: '',
      installmentNumber: 0,
      amount: regCollected,
      totalCourseFee,
      previousPaidAmount: prevPaid,
      totalPaidAfter: runningPaid,
      remainingDueAfter: remAfter,
      paymentDate: input.enrollmentDate,
      paymentMethod: input.initialPaymentMethod,
      transactionRef: (input.initialTransactionRef ?? '').trim().slice(0, 100),
      notes: 'Registration fee collected at enrollment.',
      paymentStatus,
      reversalReason: '',
      reversedAt: '',
      reversedByEmail: '',
      recordedByUid: actor.uid,
      recordedByEmail: actor.email.trim().slice(0, 150),
    };

    batch.set(doc(db, 'payments', payId), {
      ...rec,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    const localRec: PaymentTransactionRecord = {
      id: payId,
      ...rec,
      createdAt: null,
      updatedAt: null,
    };
    createdReceipts.push(localRec);
    tempPayments = [localRec, ...tempPayments];

    addAuditLogToBatch(batch, {
      entityType: 'payment',
      entityId: payId,
      studentDocId,
      studentName: input.studentName,
      action: 'Registration Fee Recorded',
      details: `Receipt ${receiptNumber}: ₹${regCollected} via ${input.initialPaymentMethod} at enrollment.`,
      actor,
    });
  }

  if (advCollected > 0) {
    const payId = generateRecordId('pay');
    const receiptNumber = generateReceiptNumber(tempPayments);
    const prevPaid = runningPaid;
    runningPaid = roundMoney(runningPaid + advCollected);
    const remAfter = roundMoney(Math.max(0, totalPayable - runningPaid));
    const countsAsFirst = input.advanceEmiCountsAsFirst && Boolean(firstInstallmentDocId);
    const paymentStatus: PaymentRecordStatus = remAfter <= 0.01 ? 'PAID' : 'PARTIALLY PAID';

    const rec = {
      receiptNumber,
      studentDocId,
      studentId,
      studentName: input.studentName.trim().slice(0, 100),
      mobileNumber: input.mobileNumber.trim().slice(0, 15),
      courseName: input.courseName.trim().slice(0, 120),
      courseDuration: input.courseDuration.trim().slice(0, 60),
      paymentType: (countsAsFirst ? 'EMI' : 'Admission Fee') as PaymentType,
      installmentDocId: countsAsFirst ? firstInstallmentDocId : '',
      installmentNumber: countsAsFirst ? 1 : 0,
      amount: advCollected,
      totalCourseFee,
      previousPaidAmount: prevPaid,
      totalPaidAfter: runningPaid,
      remainingDueAfter: remAfter,
      paymentDate: input.enrollmentDate,
      paymentMethod: input.initialPaymentMethod,
      transactionRef: (input.initialTransactionRef ?? '').trim().slice(0, 100),
      notes: countsAsFirst
        ? 'Advance EMI collected at admission (Installment #1).'
        : 'Advance admission amount collected at enrollment.',
      paymentStatus,
      reversalReason: '',
      reversedAt: '',
      reversedByEmail: '',
      recordedByUid: actor.uid,
      recordedByEmail: actor.email.trim().slice(0, 150),
    };

    batch.set(doc(db, 'payments', payId), {
      ...rec,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    const localRec: PaymentTransactionRecord = {
      id: payId,
      ...rec,
      createdAt: null,
      updatedAt: null,
    };
    createdReceipts.push(localRec);

    addAuditLogToBatch(batch, {
      entityType: 'payment',
      entityId: payId,
      studentDocId,
      studentName: input.studentName,
      action: countsAsFirst ? 'Advance EMI Recorded' : 'Advance Fee Recorded',
      details: `Receipt ${receiptNumber}: ₹${advCollected} via ${input.initialPaymentMethod}.`,
      actor,
    });
  }

  addAuditLogToBatch(batch, {
    entityType: 'enrollment',
    entityId: studentDocId,
    studentDocId,
    studentName: input.studentName,
    action: 'Payment Profile Created',
    details: `ID ${studentId} • ${input.courseName} • Fee ₹${totalCourseFee} • ${installmentsDraft.length} EMI(s) • Due ₹${remainingDue}`,
    actor,
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `student_enrollments/${studentDocId}`);
  }

  return { studentDocId, studentId, createdReceipts };
}

export async function updateStudentEnrollmentProfile(
  current: StudentEnrollmentRecord,
  patch: {
    studentName: string;
    mobileNumber: string;
    whatsappNumber: string;
    email: string;
    courseName: string;
    courseDuration: string;
    totalCourseFee: number;
    status: EnrollmentStatus;
    notes: string;
  },
  actor: ActorIdentity
): Promise<void> {
  const path = `student_enrollments/${current.id}`;
  const nextTotal = roundMoney(patch.totalCourseFee);
  const nextRemaining = roundMoney(Math.max(0, nextTotal - current.totalPaid));
  const batch = writeBatch(db);

  batch.update(doc(db, 'student_enrollments', current.id), {
    studentName: patch.studentName.trim().slice(0, 100),
    mobileNumber: patch.mobileNumber.trim().slice(0, 15),
    whatsappNumber: patch.whatsappNumber.trim().slice(0, 15),
    email: patch.email.trim().slice(0, 150),
    courseName: patch.courseName.trim().slice(0, 120),
    courseDuration: patch.courseDuration.trim().slice(0, 60),
    totalCourseFee: nextTotal,
    totalPayable: nextTotal,
    remainingDue: nextRemaining,
    status: patch.status,
    notes: patch.notes.trim().slice(0, 1000),
    updatedAt: serverTimestamp(),
  });

  addAuditLogToBatch(batch, {
    entityType: 'enrollment',
    entityId: current.id,
    studentDocId: current.id,
    studentName: patch.studentName,
    action: 'Profile Updated',
    details: `Updated student details / fee ₹${current.totalCourseFee} -> ₹${nextTotal} (${patch.status}).`,
    actor,
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export interface RecordPaymentInput {
  student: StudentEnrollmentRecord;
  paymentType: PaymentType;
  installment?: EmiInstallmentRecord | null;
  amount: number;
  paymentDate: string;
  paymentMethod: PaymentMethod;
  transactionRef?: string;
  notes?: string;
}

/**
 * Checks for likely duplicate non-reversed payment entries before saving.
 */
export function findDuplicatePayment(
  input: RecordPaymentInput,
  existingPayments: PaymentTransactionRecord[]
): PaymentTransactionRecord | undefined {
  const amt = roundMoney(input.amount);
  const ref = (input.transactionRef ?? '').trim().toLowerCase();
  const instNum = input.installment?.installmentNumber ?? 0;

  return existingPayments.find((p) => {
    if (p.paymentStatus === 'REVERSED') return false;
    if (ref && p.transactionRef && p.transactionRef.trim().toLowerCase() === ref) {
      return true;
    }
    return (
      p.studentDocId === input.student.id &&
      p.paymentType === input.paymentType &&
      p.installmentNumber === instNum &&
      Math.abs(p.amount - amt) < 0.01 &&
      p.paymentDate === input.paymentDate
    );
  });
}

/**
 * Atomically records a payment, updates student totals, updates the target EMI installment,
 * generates a unique receipt number, and appends an immutable audit log entry.
 */
export async function recordStudentPayment(
  input: RecordPaymentInput,
  existingPayments: PaymentTransactionRecord[],
  actor: ActorIdentity
): Promise<PaymentTransactionRecord> {
  const amount = roundMoney(input.amount);
  if (amount <= 0) {
    throw new Error('Payment amount must be greater than ₹0.');
  }

  const prevPaid = roundMoney(input.student.totalPaid);
  const totalPayable = roundMoney(input.student.totalPayable || input.student.totalCourseFee);
  const remainingBefore = roundMoney(Math.max(0, totalPayable - prevPaid));

  if (amount > remainingBefore + 0.01) {
    throw new Error(
      `Payment amount (₹${amount}) exceeds the remaining payable balance (₹${remainingBefore}).`
    );
  }

  const duplicate = findDuplicatePayment(input, existingPayments);
  if (duplicate) {
    throw new Error(
      `Duplicate payment detected (matches Receipt ${duplicate.receiptNumber}). Please verify transaction reference or date.`
    );
  }

  const paymentId = generateRecordId('pay');
  const receiptNumber = generateReceiptNumber(existingPayments);
  const totalPaidAfter = roundMoney(prevPaid + amount);
  const remainingDueAfter = roundMoney(Math.max(0, totalPayable - totalPaidAfter));
  const nextRegPaid =
    input.paymentType === 'Registration Fee'
      ? roundMoney(input.student.registrationPaid + amount)
      : input.student.registrationPaid;

  let paymentStatus: PaymentRecordStatus = remainingDueAfter <= 0.01 ? 'PAID' : 'PARTIALLY PAID';
  const batch = writeBatch(db);

  // Update target EMI installment if paying an EMI
  if (input.paymentType === 'EMI' && input.installment) {
    const nextInstPaid = roundMoney(input.installment.paidAmount + amount);
    if (nextInstPaid > input.installment.amount + 0.01) {
      throw new Error(
        `Amount exceeds remaining balance for EMI #${input.installment.installmentNumber} (₹${roundMoney(
          input.installment.amount - input.installment.paidAmount
        )}).`
      );
    }
    const nextInstStatus = resolveInstallmentStatus(
      {
        amount: input.installment.amount,
        paidAmount: nextInstPaid,
        dueDate: input.installment.dueDate,
      },
      getTodayIso()
    );
    paymentStatus = nextInstStatus === 'PAID' ? 'PAID' : 'PARTIALLY PAID';

    batch.update(doc(db, 'emi_installments', input.installment.id), {
      paidAmount: nextInstPaid,
      paymentDate: input.paymentDate,
      status: nextInstStatus,
      updatedAt: serverTimestamp(),
    });
  } else if (input.paymentType === 'Registration Fee') {
    paymentStatus = nextRegPaid >= input.student.registrationFee - 0.01 ? 'PAID' : 'PARTIALLY PAID';
  }

  const recPayload = {
    receiptNumber,
    studentDocId: input.student.id,
    studentId: input.student.studentId,
    studentName: input.student.studentName,
    mobileNumber: input.student.mobileNumber,
    courseName: input.student.courseName,
    courseDuration: input.student.courseDuration,
    paymentType: input.paymentType,
    installmentDocId: input.installment?.id ?? '',
    installmentNumber: input.installment?.installmentNumber ?? 0,
    amount,
    totalCourseFee: input.student.totalCourseFee,
    previousPaidAmount: prevPaid,
    totalPaidAfter,
    remainingDueAfter,
    paymentDate: input.paymentDate,
    paymentMethod: input.paymentMethod,
    transactionRef: (input.transactionRef ?? '').trim().slice(0, 100),
    notes: (input.notes ?? '').trim().slice(0, 1000),
    paymentStatus,
    reversalReason: '',
    reversedAt: '',
    reversedByEmail: '',
    recordedByUid: actor.uid,
    recordedByEmail: actor.email.trim().slice(0, 150),
  };

  batch.set(doc(db, 'payments', paymentId), {
    ...recPayload,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  const nextEnrollmentStatus: EnrollmentStatus =
    remainingDueAfter <= 0.01 && totalPayable > 0 ? 'completed' : input.student.status === 'dropped' ? 'dropped' : 'active';

  batch.update(doc(db, 'student_enrollments', input.student.id), {
    totalPaid: totalPaidAfter,
    registrationPaid: nextRegPaid,
    remainingDue: remainingDueAfter,
    lastPaymentDate:
      !input.student.lastPaymentDate || input.paymentDate >= input.student.lastPaymentDate
        ? input.paymentDate
        : input.student.lastPaymentDate,
    status: nextEnrollmentStatus,
    updatedAt: serverTimestamp(),
  });

  addAuditLogToBatch(batch, {
    entityType: 'payment',
    entityId: paymentId,
    studentDocId: input.student.id,
    studentName: input.student.studentName,
    action: 'Payment Recorded',
    details: `Receipt ${receiptNumber}: ₹${amount} (${input.paymentType}${
      input.installment ? ` #${input.installment.installmentNumber}` : ''
    }) via ${input.paymentMethod}. Due ₹${remainingDueAfter}.`,
    actor,
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `payments/${paymentId}`);
  }

  return {
    id: paymentId,
    ...recPayload,
    createdAt: null,
    updatedAt: null,
  };
}

/**
 * Controlled Reversal / Void of a recorded payment (NEVER permanently deleted).
 * Atomically marks payment REVERSED, restores student's due balance, adjusts EMI installment,
 * and records an immutable audit log entry.
 */
export async function reversePaymentRecord(
  payment: PaymentTransactionRecord,
  student: StudentEnrollmentRecord,
  installment: EmiInstallmentRecord | undefined,
  reason: string,
  actor: ActorIdentity
): Promise<void> {
  const cleanReason = reason.trim();
  if (cleanReason.length < 3) {
    throw new Error('Please provide a clear reason (at least 3 characters) to reverse this payment.');
  }
  if (payment.paymentStatus === 'REVERSED') {
    throw new Error('This payment has already been reversed.');
  }

  const batch = writeBatch(db);
  const reversedAtIso = new Date().toISOString();

  batch.update(doc(db, 'payments', payment.id), {
    paymentStatus: 'REVERSED',
    reversalReason: cleanReason.slice(0, 500),
    reversedAt: reversedAtIso,
    reversedByEmail: actor.email.trim().slice(0, 150),
    updatedAt: serverTimestamp(),
  });

  const nextTotalPaid = roundMoney(Math.max(0, student.totalPaid - payment.amount));
  const totalPayable = roundMoney(student.totalPayable || student.totalCourseFee);
  const nextRemainingDue = roundMoney(Math.max(0, totalPayable - nextTotalPaid));
  const nextRegPaid =
    payment.paymentType === 'Registration Fee'
      ? roundMoney(Math.max(0, student.registrationPaid - payment.amount))
      : student.registrationPaid;

  batch.update(doc(db, 'student_enrollments', student.id), {
    totalPaid: nextTotalPaid,
    registrationPaid: nextRegPaid,
    remainingDue: nextRemainingDue,
    status: nextRemainingDue > 0.01 && student.status === 'completed' ? 'active' : student.status,
    updatedAt: serverTimestamp(),
  });

  if (installment) {
    const nextInstPaid = roundMoney(Math.max(0, installment.paidAmount - payment.amount));
    const nextStatus = resolveInstallmentStatus(
      {
        amount: installment.amount,
        paidAmount: nextInstPaid,
        dueDate: installment.dueDate,
      },
      getTodayIso()
    );
    batch.update(doc(db, 'emi_installments', installment.id), {
      paidAmount: nextInstPaid,
      paymentDate: nextInstPaid > 0 ? installment.paymentDate : '',
      status: nextStatus,
      updatedAt: serverTimestamp(),
    });
  }

  addAuditLogToBatch(batch, {
    entityType: 'payment',
    entityId: payment.id,
    studentDocId: student.id,
    studentName: student.studentName,
    action: 'Payment Reversed',
    details: `Voided Receipt ${payment.receiptNumber} (₹${payment.amount}). Reason: ${cleanReason}`,
    actor,
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `payments/${payment.id}`);
  }
}

/**
 * Updates an individual EMI installment's due date, amount, or notes with full audit history.
 */
export async function updateEmiInstallmentSchedule(
  installment: EmiInstallmentRecord,
  patch: {
    dueDate: string;
    amount: number;
    notes: string;
  },
  actor: ActorIdentity
): Promise<void> {
  const nextAmount = roundMoney(patch.amount);
  if (nextAmount < installment.paidAmount) {
    throw new Error(
      `Installment amount cannot be less than the amount already paid (₹${installment.paidAmount}).`
    );
  }
  const nextStatus = resolveInstallmentStatus(
    {
      amount: nextAmount,
      paidAmount: installment.paidAmount,
      dueDate: patch.dueDate,
    },
    getTodayIso()
  );

  const batch = writeBatch(db);
  batch.update(doc(db, 'emi_installments', installment.id), {
    dueDate: patch.dueDate,
    amount: nextAmount,
    status: nextStatus,
    notes: patch.notes.trim().slice(0, 500),
    updatedAt: serverTimestamp(),
  });

  addAuditLogToBatch(batch, {
    entityType: 'installment',
    entityId: installment.id,
    studentDocId: installment.studentDocId,
    studentName: installment.studentName,
    action: 'EMI Schedule Adjusted',
    details: `EMI #${installment.installmentNumber}: Due ${installment.dueDate} -> ${patch.dueDate}, Amount ₹${installment.amount} -> ₹${nextAmount}.`,
    actor,
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `emi_installments/${installment.id}`);
  }
}

/**
 * Helper for standalone non-batch writes if needed (kept for completeness).
 */
export async function appendPaymentAuditNote(
  params: {
    entityType: PaymentAuditEntityType;
    entityId: string;
    studentDocId: string;
    studentName: string;
    action: string;
    details: string;
    actor: ActorIdentity;
  }
): Promise<void> {
  const logId = generateRecordId('pal');
  try {
    await setDoc(doc(db, 'payment_audit_logs', logId), {
      entityType: params.entityType,
      entityId: params.entityId.slice(0, 128),
      studentDocId: params.studentDocId.slice(0, 128),
      studentName: params.studentName.trim().slice(0, 100),
      action: params.action.trim().slice(0, 80),
      details: params.details.trim().slice(0, 500),
      actorUid: params.actor.uid,
      actorEmail: params.actor.email.trim().slice(0, 150),
      createdAt: serverTimestamp(),
    });
  } catch {
    // Non-blocking audit fallback
  }
}

export async function markEnrollmentStatus(
  student: StudentEnrollmentRecord,
  status: EnrollmentStatus,
  actor: ActorIdentity
): Promise<void> {
  try {
    await updateDoc(doc(db, 'student_enrollments', student.id), {
      status,
      updatedAt: serverTimestamp(),
    });
    await appendPaymentAuditNote({
      entityType: 'enrollment',
      entityId: student.id,
      studentDocId: student.id,
      studentName: student.studentName,
      action: 'Enrollment Status Changed',
      details: `${student.status} -> ${status}`,
      actor,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `student_enrollments/${student.id}`);
  }
}
