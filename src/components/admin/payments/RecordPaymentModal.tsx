import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, IndianRupee, Loader2, Search, X } from 'lucide-react';
import { type ActorIdentity } from '../../../lib/adminFirestore';
import { recordStudentPayment } from '../../../lib/paymentsFirestore';
import {
  type EmiInstallmentRecord,
  PAYMENT_METHODS,
  PAYMENT_TYPES,
  type PaymentMethod,
  type PaymentTransactionRecord,
  type PaymentType,
  type StudentEnrollmentRecord,
  formatINR,
  formatShortDate,
  getTodayIso,
  resolveInstallmentStatus,
  roundMoney,
} from '../../../types/payments';

interface RecordPaymentModalProps {
  open: boolean;
  onClose: () => void;
  enrollments: StudentEnrollmentRecord[];
  installments: EmiInstallmentRecord[];
  payments: PaymentTransactionRecord[];
  prefillStudentDocId?: string | null;
  prefillInstallmentId?: string | null;
  actor: ActorIdentity;
  onSuccess: (receipt: PaymentTransactionRecord) => void;
  onError: (msg: string) => void;
}

export function RecordPaymentModal({
  open,
  onClose,
  enrollments,
  installments,
  payments,
  prefillStudentDocId,
  prefillInstallmentId,
  actor,
  onSuccess,
  onError,
}: RecordPaymentModalProps) {
  const [searchText, setSearchText] = useState('');
  const [selectedStudentDocId, setSelectedStudentDocId] = useState('');
  const [paymentType, setPaymentType] = useState<PaymentType>('EMI');
  const [selectedInstallmentId, setSelectedInstallmentId] = useState('');
  const [amount, setAmount] = useState('');
  const [paymentDate, setPaymentDate] = useState(getTodayIso());
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Cash');
  const [transactionRef, setTransactionRef] = useState('');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const inFlightRef = useRef(false);

  const filteredStudents = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    if (!q) return enrollments;
    return enrollments.filter(
      (s) =>
        s.studentName.toLowerCase().includes(q) ||
        s.studentId.toLowerCase().includes(q) ||
        s.mobileNumber.toLowerCase().includes(q) ||
        s.courseName.toLowerCase().includes(q)
    );
  }, [enrollments, searchText]);

  const selectedStudent = useMemo(
    () => enrollments.find((s) => s.id === selectedStudentDocId) || null,
    [enrollments, selectedStudentDocId]
  );

  const studentInstallments = useMemo(() => {
    if (!selectedStudent) return [];
    return installments
      .filter((i) => i.studentDocId === selectedStudent.id)
      .sort((a, b) => a.installmentNumber - b.installmentNumber);
  }, [installments, selectedStudent]);

  const unpaidInstallments = useMemo(
    () => studentInstallments.filter((i) => resolveInstallmentStatus(i) !== 'PAID'),
    [studentInstallments]
  );

  const selectedInstallment = useMemo(
    () => studentInstallments.find((i) => i.id === selectedInstallmentId) || null,
    [studentInstallments, selectedInstallmentId]
  );

  useEffect(() => {
    if (!open) return;
    setSearchText('');
    setFormError(null);
    setPaymentDate(getTodayIso());
    setPaymentMethod('Cash');
    setTransactionRef('');
    setNotes('');
    inFlightRef.current = false;

    const initialStudentId = prefillStudentDocId || enrollments[0]?.id || '';
    setSelectedStudentDocId(initialStudentId);

    if (prefillInstallmentId) {
      const targetInst = installments.find((i) => i.id === prefillInstallmentId);
      setPaymentType('EMI');
      setSelectedInstallmentId(prefillInstallmentId);
      if (targetInst) {
        setAmount(String(roundMoney(Math.max(0, targetInst.amount - targetInst.paidAmount))));
      }
    } else {
      const st = enrollments.find((s) => s.id === initialStudentId);
      const firstUnpaid = installments
        .filter((i) => i.studentDocId === initialStudentId && resolveInstallmentStatus(i) !== 'PAID')
        .sort((a, b) => a.installmentNumber - b.installmentNumber)[0];
      if (firstUnpaid) {
        setPaymentType('EMI');
        setSelectedInstallmentId(firstUnpaid.id);
        setAmount(String(roundMoney(Math.max(0, firstUnpaid.amount - firstUnpaid.paidAmount))));
      } else {
        setPaymentType(st && st.registrationPaid < st.registrationFee ? 'Registration Fee' : 'Other');
        setSelectedInstallmentId('');
        setAmount(st ? String(roundMoney(st.remainingDue)) : '');
      }
    }
  }, [open, prefillStudentDocId, prefillInstallmentId, enrollments, installments]);

  if (!open) return null;

  const handleSelectStudent = (docId: string) => {
    setSelectedStudentDocId(docId);
    setFormError(null);
    const st = enrollments.find((s) => s.id === docId);
    const firstUnpaid = installments
      .filter((i) => i.studentDocId === docId && resolveInstallmentStatus(i) !== 'PAID')
      .sort((a, b) => a.installmentNumber - b.installmentNumber)[0];
    if (firstUnpaid) {
      setPaymentType('EMI');
      setSelectedInstallmentId(firstUnpaid.id);
      setAmount(String(roundMoney(Math.max(0, firstUnpaid.amount - firstUnpaid.paidAmount))));
    } else {
      setSelectedInstallmentId('');
      setAmount(st ? String(roundMoney(st.remainingDue)) : '');
    }
  };

  const handleSelectInstallment = (instId: string) => {
    setSelectedInstallmentId(instId);
    const target = studentInstallments.find((i) => i.id === instId);
    if (target) {
      setAmount(String(roundMoney(Math.max(0, target.amount - target.paidAmount))));
    }
  };

  const handlePaymentTypeChange = (nextType: PaymentType) => {
    setPaymentType(nextType);
    if (nextType === 'EMI') {
      const firstUnpaid = unpaidInstallments[0];
      if (firstUnpaid) {
        setSelectedInstallmentId(firstUnpaid.id);
        setAmount(String(roundMoney(Math.max(0, firstUnpaid.amount - firstUnpaid.paidAmount))));
      }
    } else if (nextType === 'Registration Fee' && selectedStudent) {
      setSelectedInstallmentId('');
      setAmount(
        String(
          roundMoney(Math.max(0, selectedStudent.registrationFee - selectedStudent.registrationPaid))
        )
      );
    } else {
      setSelectedInstallmentId('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inFlightRef.current || saving) return;
    setFormError(null);

    if (!selectedStudent) {
      setFormError('Please select a student.');
      return;
    }
    const amt = roundMoney(Number(amount));
    if (!Number.isFinite(amt) || amt <= 0) {
      setFormError('Please enter a valid payment amount greater than ₹0.');
      return;
    }
    if (paymentType === 'EMI' && unpaidInstallments.length > 0 && !selectedInstallment) {
      setFormError('Please select the EMI installment number.');
      return;
    }

    inFlightRef.current = true;
    setSaving(true);
    try {
      const receipt = await recordStudentPayment(
        {
          student: selectedStudent,
          paymentType,
          installment: paymentType === 'EMI' ? selectedInstallment : null,
          amount: amt,
          paymentDate,
          paymentMethod,
          transactionRef,
          notes,
        },
        payments,
        actor
      );
      onSuccess(receipt);
      onClose();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to save payment.';
      setFormError(msg);
      onError(msg);
    } finally {
      setSaving(false);
      inFlightRef.current = false;
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-5">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-2xl max-h-[92vh] bg-white rounded-2xl shadow-2xl border border-neutral-200 flex flex-col overflow-hidden">
        <div className="px-6 py-4 bg-[#111318] text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <IndianRupee className="w-5 h-5 text-[#FF8A00]" />
            <div>
              <h3 className="text-base font-bold">Record New Payment</h3>
              <p className="text-[11px] text-neutral-400">
                Updates dues, EMI schedule, payment ledger &amp; generates receipt automatically
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close payment modal"
            className="p-1.5 rounded-lg text-neutral-400 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="overflow-y-auto p-5 sm:p-6 space-y-4">
          {formError && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs font-semibold text-rose-700">
              {formError}
            </div>
          )}

          {enrollments.length === 0 ? (
            <div className="rounded-xl bg-amber-50 border border-amber-200 p-5 text-sm text-amber-800">
              No enrolled students found yet. Create a Student Payment Profile first under{' '}
              <strong>Student Payment Records</strong>.
            </div>
          ) : (
            <>
              {/* Search & Select Student */}
              <div className="space-y-2.5">
                <label className="block text-xs font-semibold text-[#111318]">
                  Search Student (Name / Student ID / Mobile)
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    placeholder="Type student name, JDA ID, or mobile..."
                    className="w-full min-h-[40px] pl-9 pr-3 py-2 text-sm border border-neutral-300 rounded-xl"
                  />
                </div>
                <select
                  required
                  value={selectedStudentDocId}
                  onChange={(e) => handleSelectStudent(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 text-sm font-medium border border-neutral-300 rounded-xl bg-white"
                >
                  <option value="">-- Select Student --</option>
                  {filteredStudents.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.studentId} — {s.studentName} ({s.mobileNumber}) · Due:{' '}
                      {formatINR(s.remainingDue)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Selected Student Balance Snapshot */}
              {selectedStudent && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 rounded-xl bg-[#111318] text-white p-3.5 text-xs">
                  <div className="col-span-2 sm:col-span-4 pb-2 border-b border-white/10 flex flex-wrap justify-between gap-1">
                    <span className="font-bold text-[#FF8A00]">{selectedStudent.courseName}</span>
                    <span className="text-neutral-300">{selectedStudent.courseDuration}</span>
                  </div>
                  <div>
                    <p className="text-neutral-400 text-[10px] uppercase">Total Fee</p>
                    <p className="font-bold tabular-nums mt-0.5">
                      {formatINR(selectedStudent.totalCourseFee)}
                    </p>
                  </div>
                  <div>
                    <p className="text-neutral-400 text-[10px] uppercase">Previously Paid</p>
                    <p className="font-bold text-emerald-400 tabular-nums mt-0.5">
                      {formatINR(selectedStudent.totalPaid)}
                    </p>
                  </div>
                  <div>
                    <p className="text-neutral-400 text-[10px] uppercase">Remaining Due</p>
                    <p className="font-bold text-[#FF8A00] tabular-nums mt-0.5">
                      {formatINR(selectedStudent.remainingDue)}
                    </p>
                  </div>
                  <div>
                    <p className="text-neutral-400 text-[10px] uppercase">Reg Fee</p>
                    <p className="font-bold tabular-nums mt-0.5">
                      {formatINR(selectedStudent.registrationPaid)} /{' '}
                      {formatINR(selectedStudent.registrationFee)}
                    </p>
                  </div>
                </div>
              )}

              {/* Payment Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-[#111318] mb-1">
                    Payment Type *
                  </label>
                  <select
                    value={paymentType}
                    onChange={(e) => handlePaymentTypeChange(e.target.value as PaymentType)}
                    className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl bg-white"
                  >
                    {PAYMENT_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                {paymentType === 'EMI' && (
                  <div>
                    <label className="block text-xs font-semibold text-[#111318] mb-1">
                      EMI Installment Number
                    </label>
                    <select
                      value={selectedInstallmentId}
                      onChange={(e) => handleSelectInstallment(e.target.value)}
                      className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl bg-white"
                    >
                      {unpaidInstallments.length === 0 ? (
                        <option value="">No pending installments</option>
                      ) : (
                        unpaidInstallments.map((inst) => (
                          <option key={inst.id} value={inst.id}>
                            EMI #{inst.installmentNumber} — Due {formatShortDate(inst.dueDate)} (
                            {formatINR(inst.amount - inst.paidAmount)} left)
                          </option>
                        ))
                      )}
                    </select>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-[#111318] mb-1">
                    Payment Amount (₹) *
                  </label>
                  <input
                    type="number"
                    min="1"
                    step="0.01"
                    required
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full min-h-[40px] px-3 py-2 text-sm font-bold border border-neutral-300 rounded-xl tabular-nums"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#111318] mb-1">
                    Payment Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={paymentDate}
                    onChange={(e) => setPaymentDate(e.target.value)}
                    className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#111318] mb-1">
                    Payment Method *
                  </label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                    className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl bg-white"
                  >
                    {PAYMENT_METHODS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#111318] mb-1">
                    Transaction ID / Reference (optional)
                  </label>
                  <input
                    type="text"
                    maxLength={100}
                    value={transactionRef}
                    onChange={(e) => setTransactionRef(e.target.value)}
                    placeholder="UPI UTR / Bank ref no."
                    className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#111318] mb-1">
                  Notes (optional)
                </label>
                <textarea
                  rows={2}
                  maxLength={1000}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Optional remark or receipt note..."
                  className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-xl"
                />
              </div>
            </>
          )}

          <div className="pt-2 border-t border-neutral-200 flex justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-xs font-semibold bg-neutral-100 hover:bg-neutral-200 rounded-xl cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving || enrollments.length === 0}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-[#08090C] bg-[#FF8A00] hover:bg-[#FFA02E] disabled:opacity-60 rounded-xl cursor-pointer"
            >
              {saving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <CheckCircle2 className="w-4 h-4" />
              )}
              Save Payment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
