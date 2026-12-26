import { useEffect, useMemo, useState } from 'react';
import { Loader2, Printer, RotateCcw, Search, X } from 'lucide-react';
import { type ActorIdentity } from '../../../lib/adminFirestore';
import { reversePaymentRecord } from '../../../lib/paymentsFirestore';
import {
  type EmiInstallmentRecord,
  PAYMENT_STATUS_STYLES,
  type PaymentTransactionRecord,
  type StudentEnrollmentRecord,
  formatINR,
  formatShortDate,
} from '../../../types/payments';

interface PaymentHistoryViewProps {
  payments: PaymentTransactionRecord[];
  enrollments: StudentEnrollmentRecord[];
  installments: EmiInstallmentRecord[];
  initialSearch?: string;
  actor: ActorIdentity;
  onViewReceipt: (payment: PaymentTransactionRecord) => void;
  onFeedback: (msg: string, type?: 'success' | 'error') => void;
}

export function PaymentHistoryView({
  payments,
  enrollments,
  installments,
  initialSearch = '',
  actor,
  onViewReceipt,
  onFeedback,
}: PaymentHistoryViewProps) {
  const [query, setQuery] = useState(initialSearch);
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [reversing, setReversing] = useState<PaymentTransactionRecord | null>(null);
  const [reason, setReason] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (initialSearch) setQuery(initialSearch);
  }, [initialSearch]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return payments.filter((p) => {
      if (dateFrom && p.paymentDate < dateFrom) return false;
      if (dateTo && p.paymentDate > dateTo) return false;
      if (!q) return true;
      return (
        p.studentName.toLowerCase().includes(q) ||
        p.studentId.toLowerCase().includes(q) ||
        p.mobileNumber.toLowerCase().includes(q) ||
        p.receiptNumber.toLowerCase().includes(q) ||
        p.transactionRef.toLowerCase().includes(q)
      );
    });
  }, [payments, query, dateFrom, dateTo]);

  const handleConfirmReverse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reversing) return;
    const student = enrollments.find((s) => s.id === reversing.studentDocId);
    if (!student) {
      onFeedback('Linked student profile not found.', 'error');
      return;
    }
    const inst = installments.find((i) => i.id === reversing.installmentDocId);
    setBusy(true);
    try {
      await reversePaymentRecord(reversing, student, inst, reason, actor);
      onFeedback(`Reversed receipt ${reversing.receiptNumber} and logged audit entry.`, 'success');
      setReversing(null);
      setReason('');
    } catch (err) {
      onFeedback(err instanceof Error ? err.message : 'Unable to reverse payment.', 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="bg-white border border-neutral-200 rounded-2xl p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 shadow-[0_2px_10px_rgba(17,19,24,0.03)]">
        <div className="relative lg:col-span-2">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search student name, mobile, receipt no., UTR..."
            className="w-full min-h-[40px] pl-9 pr-3 py-2 text-sm border border-neutral-300 rounded-xl"
          />
        </div>
        <input
          type="date"
          value={dateFrom}
          onChange={(e) => setDateFrom(e.target.value)}
          className="min-h-[40px] px-3 py-2 text-xs border border-neutral-300 rounded-xl"
          aria-label="From date"
        />
        <input
          type="date"
          value={dateTo}
          onChange={(e) => setDateTo(e.target.value)}
          className="min-h-[40px] px-3 py-2 text-xs border border-neutral-300 rounded-xl"
          aria-label="To date"
        />
      </div>

      {/* Controlled Reversal Modal */}
      {reversing && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
            onClick={() => setReversing(null)}
            aria-hidden="true"
          />
          <form
            onSubmit={handleConfirmReverse}
            className="relative z-10 w-full max-w-md bg-white rounded-2xl border border-neutral-200 shadow-2xl overflow-hidden"
          >
            <div className="px-5 py-4 bg-rose-700 text-white flex items-center justify-between">
              <h3 className="text-sm font-bold">Reverse Payment Receipt</h3>
              <button
                type="button"
                onClick={() => setReversing(null)}
                className="text-white/80 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-3 text-xs">
              <p className="text-[#52525B] leading-relaxed">
                Recorded payments are never permanently deleted. Reversing{' '}
                <strong className="text-[#111318]">{reversing.receiptNumber}</strong> (
                <strong className="text-[#111318]">{formatINR(reversing.amount)}</strong>) marks it{' '}
                <strong>REVERSED</strong>, restores the student&rsquo;s balance, and saves a permanent audit log.
              </p>
              <div>
                <label className="block font-semibold text-[#111318] mb-1">
                  Mandatory Reversal Reason *
                </label>
                <textarea
                  rows={3}
                  required
                  minLength={3}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="e.g., Entered wrong amount, duplicate cash entry..."
                  className="w-full px-3 py-2 border border-neutral-300 rounded-xl"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setReversing(null)}
                  className="px-3.5 py-2 font-semibold bg-neutral-100 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex items-center gap-1.5 px-4 py-2 font-bold bg-rose-600 text-white rounded-xl cursor-pointer"
                >
                  {busy && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  Confirm Reversal
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-[0_2px_10px_rgba(17,19,24,0.03)]">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-sm text-[#52525B]">
            No payment transactions found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-[#111318] text-white text-left">
                  <th className="px-4 py-3 font-semibold">Receipt No.</th>
                  <th className="px-4 py-3 font-semibold">Date</th>
                  <th className="px-4 py-3 font-semibold">Student</th>
                  <th className="px-4 py-3 font-semibold">Type / EMI</th>
                  <th className="px-4 py-3 font-semibold text-right">Amount Paid</th>
                  <th className="px-4 py-3 font-semibold">Method</th>
                  <th className="px-4 py-3 font-semibold">Reference</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {filtered.map((p) => {
                  const st = PAYMENT_STATUS_STYLES[p.paymentStatus];
                  return (
                    <tr key={p.id} className="hover:bg-neutral-50">
                      <td className="px-4 py-3 font-bold tabular-nums whitespace-nowrap">
                        {p.receiptNumber}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        {formatShortDate(p.paymentDate)}
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-semibold text-[#111318]">{p.studentName}</p>
                        <p className="text-[11px] text-[#52525B] tabular-nums">{p.mobileNumber}</p>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        {p.paymentType}
                        {p.installmentNumber > 0 ? ` #${p.installmentNumber}` : ''}
                      </td>
                      <td className="px-4 py-3 text-right font-bold tabular-nums whitespace-nowrap">
                        {formatINR(p.amount)}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">{p.paymentMethod}</td>
                      <td className="px-4 py-3 font-mono text-[11px] text-[#52525B]">
                        {p.transactionRef || '—'}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${st.bg} ${st.text} ${st.border}`}
                        >
                          {p.paymentStatus}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onViewReceipt(p)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#F4F5F7] hover:bg-neutral-200 font-semibold cursor-pointer"
                          >
                            <Printer className="w-3 h-3" /> Receipt
                          </button>
                          {p.paymentStatus !== 'REVERSED' && (
                            <button
                              type="button"
                              onClick={() => {
                                setReversing(p);
                                setReason('');
                              }}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 font-semibold cursor-pointer"
                              title="Reverse / Void payment"
                            >
                              <RotateCcw className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
