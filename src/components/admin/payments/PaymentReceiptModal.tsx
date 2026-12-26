import { useEffect } from 'react';
import { Printer, X, CheckCircle2, AlertTriangle } from 'lucide-react';
import { siteConfig } from '../../../data/siteConfig';
import {
  type PaymentTransactionRecord,
  formatINR,
  formatShortDate,
} from '../../../types/payments';

interface PaymentReceiptModalProps {
  payment: PaymentTransactionRecord | null;
  onClose: () => void;
  autoPrint?: boolean;
}

export function PaymentReceiptModal({
  payment,
  onClose,
  autoPrint = false,
}: PaymentReceiptModalProps) {
  useEffect(() => {
    if (!payment) return;
    document.body.classList.add('jda-printing-receipt');
    return () => {
      document.body.classList.remove('jda-printing-receipt');
    };
  }, [payment]);

  useEffect(() => {
    if (!payment || !autoPrint) return;
    const t = window.setTimeout(() => {
      window.print();
    }, 280);
    return () => window.clearTimeout(t);
  }, [payment, autoPrint]);

  if (!payment) return null;

  const isReversed = payment.paymentStatus === 'REVERSED';

  const handlePrint = () => {
    document.body.classList.add('jda-printing-receipt');
    window.print();
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6">
      <div
        className="jda-no-print fixed inset-0 bg-black/65 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-3xl max-h-[94vh] flex flex-col bg-white rounded-2xl shadow-2xl border border-neutral-200 overflow-hidden">
        {/* Top Modal Controls (hidden when printing) */}
        <div className="jda-no-print px-5 py-3.5 bg-[#111318] text-white flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <CheckCircle2 className="w-4 h-4 text-[#FF8A00] shrink-0" />
            <p className="text-sm font-bold truncate">
              Payment Receipt · {payment.receiptNumber}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-[#08090C] bg-[#FF8A00] hover:bg-[#FFA02E] rounded-xl cursor-pointer transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              Print Receipt
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close receipt preview"
              className="p-2 rounded-xl text-neutral-300 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Receipt Body */}
        <div className="overflow-y-auto p-4 sm:p-6 bg-[#F4F5F7]">
          <div
            id="jda-printable-receipt"
            className="relative bg-white border border-neutral-300 rounded-xl overflow-hidden shadow-sm max-w-[720px] mx-auto"
          >
            {/* Reversed Watermark */}
            {isReversed && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center z-20"
              >
                <span className="rotate-[-24deg] text-5xl sm:text-6xl font-black tracking-[0.2em] text-rose-600/20 border-4 border-rose-600/25 px-6 py-2 rounded-xl uppercase">
                  REVERSED
                </span>
              </div>
            )}

            {/* Top Orange Accent Bar */}
            <div className="h-2 bg-[#FF8A00]" />

            {/* Academy Header */}
            <div className="px-6 py-5 border-b border-neutral-200 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <img
                  src={siteConfig.logoUrl}
                  alt="JDA Logo"
                  className="w-12 h-12 object-contain shrink-0 rounded-lg border border-neutral-200 p-1 bg-[#111318]"
                />
                <div>
                  <h2 className="text-lg sm:text-xl font-black tracking-tight text-[#111318]">
                    JANGALMAHAL DIGITAL ACADEMY
                  </h2>
                  <p className="text-xs font-semibold text-[#FF8A00] mt-0.5">
                    Professional Skill Development &amp; AI Learning Institute
                  </p>
                  <p className="text-[11px] text-[#52525B] mt-1 leading-snug">
                    Bachurdoba (Near Jolsha Lodge), Jhargram, West Bengal
                  </p>
                  <p className="text-[11px] text-[#52525B] leading-snug">
                    WhatsApp: 7001189925 / 7047444911 &nbsp;|&nbsp; Website:
                    www.jangalmahaldigitalacademy.com
                  </p>
                </div>
              </div>

              <div className="sm:text-right shrink-0">
                <span className="inline-block px-3 py-1 rounded-md bg-[#111318] text-white text-xs font-bold tracking-[0.14em] uppercase">
                  PAYMENT RECEIPT
                </span>
                <p className="text-xs font-bold text-[#111318] mt-2 tabular-nums">
                  {payment.receiptNumber}
                </p>
                <p className="text-[11px] text-[#52525B] mt-0.5">
                  Date: {formatShortDate(payment.paymentDate)}
                </p>
              </div>
            </div>

            {isReversed && (
              <div className="mx-6 mt-4 px-3.5 py-2.5 rounded-lg bg-rose-50 border border-rose-200 flex items-start gap-2 text-xs text-rose-800">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <div>
                  <strong>Receipt Reversed / Voided:</strong> {payment.reversalReason}
                  {payment.reversedByEmail && (
                    <span className="block text-[11px] text-rose-700 mt-0.5">
                      Reversed by {payment.reversedByEmail}
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Receipt Details Grid */}
            <div className="p-6 space-y-5">
              {/* Student & Course Box */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl bg-[#F8F9FA] border border-neutral-200 p-4 text-xs">
                <div className="space-y-1.5">
                  <div className="flex justify-between gap-2">
                    <span className="text-[#52525B]">Student ID</span>
                    <span className="font-bold text-[#111318] tabular-nums">
                      {payment.studentId}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#52525B]">Student Name</span>
                    <span className="font-bold text-[#111318] text-right">
                      {payment.studentName}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#52525B]">Mobile Number</span>
                    <span className="font-semibold text-[#111318] tabular-nums">
                      {payment.mobileNumber}
                    </span>
                  </div>
                </div>
                <div className="space-y-1.5 sm:border-l sm:border-neutral-200 sm:pl-4">
                  <div className="flex justify-between gap-2">
                    <span className="text-[#52525B]">Course Name</span>
                    <span className="font-bold text-[#111318] text-right">
                      {payment.courseName}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#52525B]">Course Duration</span>
                    <span className="font-semibold text-[#111318]">{payment.courseDuration}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#52525B]">Total Course Fee</span>
                    <span className="font-bold text-[#111318] tabular-nums">
                      {formatINR(payment.totalCourseFee)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Payment Breakdown Table */}
              <div className="border border-neutral-200 rounded-xl overflow-hidden">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="bg-[#111318] text-white text-left">
                      <th className="px-4 py-2.5 font-semibold">Description</th>
                      <th className="px-4 py-2.5 font-semibold text-right">Details / Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-200">
                    <tr>
                      <td className="px-4 py-2.5 text-[#52525B]">Payment Type</td>
                      <td className="px-4 py-2.5 font-semibold text-[#111318] text-right">
                        {payment.paymentType}
                        {payment.installmentNumber > 0
                          ? ` — Installment #${payment.installmentNumber}`
                          : ''}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 text-[#52525B]">Payment Method</td>
                      <td className="px-4 py-2.5 font-semibold text-[#111318] text-right">
                        {payment.paymentMethod}
                      </td>
                    </tr>
                    {payment.transactionRef && (
                      <tr>
                        <td className="px-4 py-2.5 text-[#52525B]">Transaction ID / Ref</td>
                        <td className="px-4 py-2.5 font-mono text-[11px] font-semibold text-[#111318] text-right">
                          {payment.transactionRef}
                        </td>
                      </tr>
                    )}
                    <tr>
                      <td className="px-4 py-2.5 text-[#52525B]">Previous Paid Amount</td>
                      <td className="px-4 py-2.5 font-semibold text-[#111318] text-right tabular-nums">
                        {formatINR(payment.previousPaidAmount)}
                      </td>
                    </tr>
                    <tr className="bg-emerald-50/70">
                      <td className="px-4 py-2.5 font-bold text-[#111318]">
                        Current Payment Amount
                      </td>
                      <td className="px-4 py-2.5 font-black text-emerald-700 text-right tabular-nums text-sm">
                        {formatINR(payment.amount)}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 text-[#52525B]">Total Paid Amount (Cumulative)</td>
                      <td className="px-4 py-2.5 font-bold text-[#111318] text-right tabular-nums">
                        {formatINR(payment.totalPaidAfter)}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 text-[#52525B]">Remaining Due Amount</td>
                      <td className="px-4 py-2.5 font-bold text-orange-700 text-right tabular-nums">
                        {formatINR(payment.remainingDueAfter)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {payment.notes && (
                <p className="text-[11px] text-[#52525B] bg-neutral-50 border border-neutral-200 rounded-lg px-3.5 py-2">
                  <strong className="text-[#111318]">Note:</strong> {payment.notes}
                </p>
              )}

              {/* Bottom Summary & Signature Block */}
              <div className="pt-3 border-t border-neutral-200 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                <div className="space-y-2">
                  <p className="text-sm font-black text-[#111318] tabular-nums">
                    Amount Received:{' '}
                    <span className="border-b-2 border-[#111318] pb-0.5 px-1">
                      {formatINR(payment.amount)}
                    </span>
                  </p>
                  <p className="text-xs font-semibold text-[#52525B]">
                    Payment Status:{' '}
                    <span
                      className={`inline-block ml-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wide ${
                        payment.paymentStatus === 'PAID'
                          ? 'bg-emerald-600 text-white'
                          : payment.paymentStatus === 'PARTIALLY PAID'
                            ? 'bg-amber-500 text-white'
                            : 'bg-neutral-500 text-white'
                      }`}
                    >
                      {payment.paymentStatus}
                    </span>
                  </p>
                </div>

                <div className="sm:text-right pt-6 sm:pt-0">
                  <div className="inline-block w-48 border-b border-[#111318]" />
                  <p className="text-[11px] font-semibold text-[#52525B] mt-1">
                    Authorized Signature
                  </p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-3 bg-[#111318] text-white flex flex-col sm:flex-row items-center justify-between gap-1 text-[11px]">
              <span>Thank you for choosing Jangalmahal Digital Academy.</span>
              <span className="text-neutral-400">Computer-generated official receipt</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
