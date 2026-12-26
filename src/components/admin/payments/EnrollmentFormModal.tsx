import React, { useEffect, useMemo, useState } from 'react';
import { Calendar, CheckCircle2, Loader2, UserPlus, X } from 'lucide-react';
import { coursesData } from '../../../data/courses';
import { type ActorIdentity } from '../../../lib/adminFirestore';
import {
  type CreateEnrollmentInput,
  createStudentEnrollmentWithPlan,
} from '../../../lib/paymentsFirestore';
import {
  PAYMENT_METHODS,
  type PaymentMethod,
  type PaymentTransactionRecord,
  type StudentEnrollmentRecord,
  addMonthsWithDay,
  buildEmiScheduleDraft,
  formatINR,
  formatShortDate,
  getTodayIso,
  roundMoney,
} from '../../../types/payments';
import type { EnquiryRecord } from '../../../types/admin';

interface EnrollmentFormModalProps {
  open: boolean;
  onClose: () => void;
  existingEnrollments: StudentEnrollmentRecord[];
  existingPayments: PaymentTransactionRecord[];
  courseOptions: string[];
  prefillEnquiry?: EnquiryRecord | null;
  actor: ActorIdentity;
  onCreated: (result: {
    studentDocId: string;
    studentId: string;
    createdReceipts: PaymentTransactionRecord[];
  }) => void;
  onError: (msg: string) => void;
}

export function EnrollmentFormModal({
  open,
  onClose,
  existingEnrollments,
  existingPayments,
  courseOptions,
  prefillEnquiry,
  actor,
  onCreated,
  onError,
}: EnrollmentFormModalProps) {
  const today = getTodayIso();
  const [studentName, setStudentName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [email, setEmail] = useState('');
  const [enquiryId, setEnquiryId] = useState('');
  const [courseName, setCourseName] = useState(courseOptions[0] || '');
  const [courseDuration, setCourseDuration] = useState('6 Months');
  const [enrollmentDate, setEnrollmentDate] = useState(today);

  // Fee & EMI Plan state
  const [totalCourseFee, setTotalCourseFee] = useState('14999');
  const [registrationFee, setRegistrationFee] = useState('2999');
  const [advanceEmiAmount, setAdvanceEmiAmount] = useState('1000');
  const [advanceEmiCountsAsFirst, setAdvanceEmiCountsAsFirst] = useState(true);
  const [emiCount, setEmiCount] = useState('12');
  const [monthlyEmiAmount, setMonthlyEmiAmount] = useState('1000');
  const [monthlyDueDay, setMonthlyDueDay] = useState('5');
  const [firstEmiDate, setFirstEmiDate] = useState(addMonthsWithDay(today, 1, 5));

  // Initial admission payment collection
  const [collectRegFeeNow, setCollectRegFeeNow] = useState(true);
  const [collectAdvanceEmiNow, setCollectAdvanceEmiNow] = useState(true);
  const [initialPaymentMethod, setInitialPaymentMethod] = useState<PaymentMethod>('Cash');
  const [initialTransactionRef, setInitialTransactionRef] = useState('');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const t = getTodayIso();
    if (prefillEnquiry) {
      setStudentName(prefillEnquiry.studentName);
      setMobileNumber(prefillEnquiry.mobileNumber);
      setWhatsappNumber(prefillEnquiry.whatsappNumber || prefillEnquiry.mobileNumber);
      setEmail(prefillEnquiry.email);
      setEnquiryId(prefillEnquiry.id);
      const matched = coursesData.find(
        (c) => c.title.toLowerCase() === prefillEnquiry.courseInterested.toLowerCase()
      );
      setCourseName(prefillEnquiry.courseInterested || courseOptions[0] || '');
      setCourseDuration(matched?.duration || '6 Months');
    } else {
      setStudentName('');
      setMobileNumber('');
      setWhatsappNumber('');
      setEmail('');
      setEnquiryId('');
      const defaultCourse = courseOptions[0] || '';
      const matched = coursesData.find((c) => c.title === defaultCourse);
      setCourseName(defaultCourse);
      setCourseDuration(matched?.duration || '6 Months');
    }
    setEnrollmentDate(t);
    setTotalCourseFee('14999');
    setRegistrationFee('2999');
    setAdvanceEmiAmount('1000');
    setAdvanceEmiCountsAsFirst(true);
    setEmiCount('12');
    setMonthlyEmiAmount('1000');
    setMonthlyDueDay('5');
    setFirstEmiDate(addMonthsWithDay(t, 1, 5));
    setCollectRegFeeNow(true);
    setCollectAdvanceEmiNow(true);
    setInitialPaymentMethod('Cash');
    setInitialTransactionRef('');
    setNotes('');
    setFormError(null);
  }, [open, prefillEnquiry, courseOptions]);

  const parsed = useMemo(() => {
    const fee = Math.max(0, Number(totalCourseFee) || 0);
    const reg = Math.max(0, Number(registrationFee) || 0);
    const adv = Math.max(0, Number(advanceEmiAmount) || 0);
    const count = Math.max(0, Math.min(60, Math.round(Number(emiCount) || 0)));
    const monthly = Math.max(0, Number(monthlyEmiAmount) || 0);
    const dueDay = Math.min(31, Math.max(1, Math.round(Number(monthlyDueDay) || 5)));

    const initialPaid = roundMoney(
      (collectRegFeeNow ? reg : 0) + (collectAdvanceEmiNow ? adv : 0)
    );
    const remaining = roundMoney(Math.max(0, fee - initialPaid));

    const previewSchedule = buildEmiScheduleDraft({
      totalCourseFee: fee,
      registrationFee: reg,
      advanceEmiAmount: adv,
      advanceEmiCountsAsFirst,
      emiCount: count,
      monthlyEmiAmount: monthly,
      enrollmentDate,
      firstEmiDate,
      monthlyDueDay: dueDay,
      recordAdvanceNow: collectAdvanceEmiNow && adv > 0,
    });

    return { fee, reg, adv, count, monthly, dueDay, initialPaid, remaining, previewSchedule };
  }, [
    totalCourseFee,
    registrationFee,
    advanceEmiAmount,
    advanceEmiCountsAsFirst,
    emiCount,
    monthlyEmiAmount,
    enrollmentDate,
    firstEmiDate,
    monthlyDueDay,
    collectRegFeeNow,
    collectAdvanceEmiNow,
  ]);

  if (!open) return null;

  const handleCourseChange = (nextCourse: string) => {
    setCourseName(nextCourse);
    const matched = coursesData.find((c) => c.title === nextCourse);
    if (matched?.duration) setCourseDuration(matched.duration);
  };

  const handleAutoCalcEmi = () => {
    const balance = Math.max(0, parsed.fee - parsed.reg);
    if (parsed.count > 0) {
      setMonthlyEmiAmount(String(roundMoney(balance / parsed.count)));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;
    setFormError(null);

    if (studentName.trim().length < 2) {
      setFormError('Student name must be at least 2 characters.');
      return;
    }
    if (!/^[0-9+\-\s]{10,15}$/.test(mobileNumber.trim())) {
      setFormError('Please enter a valid 10–15 digit mobile number.');
      return;
    }
    if (whatsappNumber.trim() && !/^[0-9+\-\s]{10,15}$/.test(whatsappNumber.trim())) {
      setFormError('WhatsApp number must be 10–15 digits or empty.');
      return;
    }
    if (
      email.trim() &&
      !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email.trim())
    ) {
      setFormError('Please enter a valid email address or leave blank.');
      return;
    }
    if (parsed.fee <= 0) {
      setFormError('Total course fee must be greater than ₹0.');
      return;
    }
    if (parsed.reg > parsed.fee) {
      setFormError('Registration fee cannot exceed the total course fee.');
      return;
    }
    if (parsed.initialPaid > parsed.fee) {
      setFormError('Initial collected amount cannot exceed the total course fee.');
      return;
    }

    setSaving(true);
    try {
      const payload: CreateEnrollmentInput = {
        enquiryId,
        studentName,
        mobileNumber,
        whatsappNumber,
        email,
        courseName,
        courseDuration,
        enrollmentDate,
        totalCourseFee: parsed.fee,
        registrationFee: parsed.reg,
        advanceEmiAmount: parsed.adv,
        advanceEmiCountsAsFirst,
        emiCount: parsed.count,
        monthlyEmiAmount: parsed.monthly,
        firstEmiDate,
        monthlyDueDay: parsed.dueDay,
        collectRegFeeNow,
        collectAdvanceEmiNow,
        initialPaymentMethod,
        initialTransactionRef,
        notes,
      };
      const result = await createStudentEnrollmentWithPlan(
        payload,
        existingEnrollments,
        existingPayments,
        actor
      );
      onCreated(result);
      onClose();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to create student payment profile.';
      setFormError(msg);
      onError(msg);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-5">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-4xl max-h-[92vh] bg-white rounded-2xl shadow-2xl border border-neutral-200 flex flex-col overflow-hidden">
        <div className="px-6 py-4 bg-[#111318] text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <UserPlus className="w-5 h-5 text-[#FF8A00]" />
            <div>
              <h3 className="text-base font-bold">Create Student Payment Profile</h3>
              <p className="text-[11px] text-neutral-400">
                Auto-generates unique Student ID, EMI installment schedule &amp; admission receipts
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enrollment form"
            className="p-1.5 rounded-lg text-neutral-400 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="overflow-y-auto p-5 sm:p-6 space-y-6">
          {formError && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs font-semibold text-rose-700">
              {formError}
            </div>
          )}

          {/* Student Info */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#FF8A00]">
              1. Student &amp; Course Information
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#111318] mb-1">
                  Student Name *
                </label>
                <input
                  type="text"
                  required
                  maxLength={100}
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#111318] mb-1">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  required
                  maxLength={15}
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value)}
                  className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#111318] mb-1">
                  WhatsApp Number
                </label>
                <input
                  type="tel"
                  maxLength={15}
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value)}
                  placeholder="Optional"
                  className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#111318] mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  maxLength={150}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Optional"
                  className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#111318] mb-1">
                  Course Name *
                </label>
                <select
                  value={courseName}
                  onChange={(e) => handleCourseChange(e.target.value)}
                  className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl bg-white"
                >
                  {courseOptions.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-semibold text-[#111318] mb-1">
                    Duration *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={60}
                    value={courseDuration}
                    onChange={(e) => setCourseDuration(e.target.value)}
                    className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#111318] mb-1">
                    Enroll Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={enrollmentDate}
                    onChange={(e) => setEnrollmentDate(e.target.value)}
                    className="w-full min-h-[40px] px-2.5 py-2 text-xs border border-neutral-300 rounded-xl"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Course Fee & EMI Structure */}
          <div className="space-y-3 pt-4 border-t border-neutral-200">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#FF8A00]">
                2. Course Fee &amp; EMI Plan
              </h4>
              <button
                type="button"
                onClick={handleAutoCalcEmi}
                className="text-xs font-semibold text-[#111318] hover:text-[#FF8A00] underline cursor-pointer"
              >
                Auto-calculate Monthly EMI
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#111318] mb-1">
                  Total Course Fee (₹) *
                </label>
                <input
                  type="number"
                  min="0"
                  step="1"
                  required
                  value={totalCourseFee}
                  onChange={(e) => setTotalCourseFee(e.target.value)}
                  className="w-full min-h-[40px] px-3 py-2 text-sm font-semibold border border-neutral-300 rounded-xl tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#111318] mb-1">
                  Registration Fee (₹)
                </label>
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={registrationFee}
                  onChange={(e) => setRegistrationFee(e.target.value)}
                  className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#111318] mb-1">
                  Advance EMI Amount (₹)
                </label>
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={advanceEmiAmount}
                  onChange={(e) => setAdvanceEmiAmount(e.target.value)}
                  className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#111318] mb-1">
                  No. of EMI Installments
                </label>
                <input
                  type="number"
                  min="0"
                  max="60"
                  step="1"
                  value={emiCount}
                  onChange={(e) => setEmiCount(e.target.value)}
                  className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#111318] mb-1">
                  Monthly EMI Amount (₹)
                </label>
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={monthlyEmiAmount}
                  onChange={(e) => setMonthlyEmiAmount(e.target.value)}
                  className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#111318] mb-1">
                  Next / First EMI Date
                </label>
                <input
                  type="date"
                  value={firstEmiDate}
                  onChange={(e) => setFirstEmiDate(e.target.value)}
                  className="w-full min-h-[40px] px-3 py-2 text-xs border border-neutral-300 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#111318] mb-1">
                  Monthly Due Day (1–31)
                </label>
                <input
                  type="number"
                  min="1"
                  max="31"
                  value={monthlyDueDay}
                  onChange={(e) => setMonthlyDueDay(e.target.value)}
                  className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#111318] mb-1">
                  Initial Payment Mode
                </label>
                <select
                  value={initialPaymentMethod}
                  onChange={(e) => setInitialPaymentMethod(e.target.value as PaymentMethod)}
                  className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl bg-white"
                >
                  {PAYMENT_METHODS.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Advance EMI Rule & Collect Now Checkboxes */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-[#F4F5F7] rounded-xl p-3.5 border border-neutral-200 text-xs">
              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={advanceEmiCountsAsFirst}
                  onChange={(e) => setAdvanceEmiCountsAsFirst(e.target.checked)}
                  className="mt-0.5 accent-[#FF8A00]"
                />
                <span>
                  <strong className="text-[#111318]">Advance EMI counts as EMI #1</strong>
                  <span className="block text-[#52525B]">
                    Total schedule stays exactly {parsed.count} installments
                  </span>
                </span>
              </label>

              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={collectRegFeeNow}
                  onChange={(e) => setCollectRegFeeNow(e.target.checked)}
                  className="mt-0.5 accent-emerald-600"
                />
                <span>
                  <strong className="text-[#111318]">Collect Registration Fee today</strong>
                  <span className="block text-[#52525B]">
                    Generates receipt for {formatINR(parsed.reg)}
                  </span>
                </span>
              </label>

              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={collectAdvanceEmiNow}
                  onChange={(e) => setCollectAdvanceEmiNow(e.target.checked)}
                  className="mt-0.5 accent-emerald-600"
                />
                <span>
                  <strong className="text-[#111318]">Collect Advance EMI today</strong>
                  <span className="block text-[#52525B]">
                    Generates receipt for {formatINR(parsed.adv)}
                  </span>
                </span>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#111318] mb-1">
                  Transaction Ref / UPI ID (optional)
                </label>
                <input
                  type="text"
                  maxLength={100}
                  value={initialTransactionRef}
                  onChange={(e) => setInitialTransactionRef(e.target.value)}
                  placeholder="Optional reference for initial payment"
                  className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#111318] mb-1">Notes</label>
                <input
                  type="text"
                  maxLength={1000}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Batch timing or fee remarks"
                  className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl"
                />
              </div>
            </div>
          </div>

          {/* Live Financial Summary & EMI Schedule Preview */}
          <div className="rounded-2xl bg-[#111318] text-white p-4 sm:p-5 space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="bg-white/[0.05] rounded-xl p-3 border border-white/10">
                <p className="text-neutral-400">Total Course Fee</p>
                <p className="text-base font-bold mt-0.5 tabular-nums">{formatINR(parsed.fee)}</p>
              </div>
              <div className="bg-emerald-500/15 rounded-xl p-3 border border-emerald-400/30">
                <p className="text-emerald-300">Collected Today</p>
                <p className="text-base font-bold text-emerald-300 mt-0.5 tabular-nums">
                  {formatINR(parsed.initialPaid)}
                </p>
              </div>
              <div className="bg-[#FF8A00]/15 rounded-xl p-3 border border-[#FF8A00]/35">
                <p className="text-[#FF8A00]">Remaining Payable</p>
                <p className="text-base font-bold text-[#FF8A00] mt-0.5 tabular-nums">
                  {formatINR(parsed.remaining)}
                </p>
              </div>
              <div className="bg-white/[0.05] rounded-xl p-3 border border-white/10">
                <p className="text-neutral-400">Installments</p>
                <p className="text-base font-bold mt-0.5 tabular-nums">
                  {parsed.previewSchedule.length} EMI(s)
                </p>
              </div>
            </div>

            {parsed.previewSchedule.length > 0 && (
              <div className="max-h-40 overflow-y-auto rounded-xl border border-white/10 bg-black/30">
                <table className="w-full text-[11px]">
                  <thead className="sticky top-0 bg-[#1B1F27] text-neutral-300 text-left">
                    <tr>
                      <th className="px-3 py-2">EMI #</th>
                      <th className="px-3 py-2">Due Date</th>
                      <th className="px-3 py-2 text-right">Amount</th>
                      <th className="px-3 py-2 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/8">
                    {parsed.previewSchedule.map((row) => (
                      <tr key={row.installmentNumber}>
                        <td className="px-3 py-1.5 font-semibold tabular-nums">
                          #{row.installmentNumber}
                        </td>
                        <td className="px-3 py-1.5 text-neutral-300">
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-[#FF8A00]" />
                            {formatShortDate(row.dueDate)}
                          </span>
                        </td>
                        <td className="px-3 py-1.5 text-right tabular-nums">
                          {formatINR(row.amount)}
                        </td>
                        <td className="px-3 py-1.5 text-right">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              row.status === 'PAID'
                                ? 'bg-emerald-600 text-white'
                                : row.status === 'OVERDUE'
                                  ? 'bg-rose-600 text-white'
                                  : 'bg-[#FF8A00]/20 text-[#FF8A00]'
                            }`}
                          >
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="flex flex-wrap justify-end gap-2.5 pt-2 border-t border-neutral-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-xs font-semibold bg-neutral-100 hover:bg-neutral-200 rounded-xl cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-[#08090C] bg-[#FF8A00] hover:bg-[#FFA02E] disabled:opacity-60 rounded-xl cursor-pointer"
            >
              {saving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <CheckCircle2 className="w-4 h-4" />
              )}
              Save Payment Profile &amp; Schedule
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
