import { useMemo, useState } from 'react';
import { Eye, Printer, Receipt, Search } from 'lucide-react';
import {
  PAYMENT_STATUS_STYLES,
  type PaymentTransactionRecord,
  formatINR,
  formatShortDate,
} from '../../../types/payments';

interface PaymentReceiptsViewProps {
  payments: PaymentTransactionRecord[];
  onViewReceipt: (payment: PaymentTransactionRecord, autoPrint?: boolean) => void;
}

export function PaymentReceiptsView({ payments, onViewReceipt }: PaymentReceiptsViewProps) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return payments;
    return payments.filter(
      (p) =>
        p.receiptNumber.toLowerCase().includes(q) ||
        p.studentName.toLowerCase().includes(q) ||
        p.studentId.toLowerCase().includes(q) ||
        p.mobileNumber.toLowerCase().includes(q) ||
        p.courseName.toLowerCase().includes(q)
    );
  }, [payments, query]);

  return (
    <div className="space-y-5">
      <div className="bg-white border border-neutral-200 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 shadow-[0_2px_10px_rgba(17,19,24,0.03)]">
        <div className="relative flex-1 min-w-[240px] max-w-md">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by receipt number, student name, mobile..."
            className="w-full min-h-[40px] pl-9 pr-3 py-2 text-sm border border-neutral-300 rounded-xl"
          />
        </div>
        <p className="text-xs font-semibold text-[#52525B]">
          {filtered.length} receipt(s) · Reprinting never creates duplicate entries
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border border-neutral-200 rounded-2xl p-12 text-center space-y-2">
          <Receipt className="w-8 h-8 text-[#FF8A00] mx-auto" />
          <p className="text-sm font-semibold text-[#111318]">No receipts generated yet</p>
          <p className="text-xs text-[#52525B]">
            Receipts appear automatically after recording any student fee or EMI payment.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((p) => {
            const st = PAYMENT_STATUS_STYLES[p.paymentStatus];
            return (
              <div
                key={p.id}
                className="bg-white border border-neutral-200 rounded-2xl p-5 flex flex-col justify-between shadow-[0_2px_10px_rgba(17,19,24,0.03)]"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-black text-[#111318] tabular-nums">
                        {p.receiptNumber}
                      </p>
                      <p className="text-[11px] text-[#52525B] mt-0.5">
                        {formatShortDate(p.paymentDate)}
                      </p>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${st.bg} ${st.text} ${st.border}`}
                    >
                      {p.paymentStatus}
                    </span>
                  </div>

                  <div className="mt-4 pt-3 border-t border-neutral-100 space-y-1 text-xs">
                    <p className="font-bold text-[#111318]">{p.studentName}</p>
                    <p className="text-[#52525B]">
                      {p.studentId} · {p.courseName}
                    </p>
                    <p className="text-[#52525B]">
                      {p.paymentType}
                      {p.installmentNumber > 0 ? ` #${p.installmentNumber}` : ''} via{' '}
                      {p.paymentMethod}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center justify-between gap-2">
                  <p className="text-lg font-black text-[#111318] tabular-nums">
                    {formatINR(p.amount)}
                  </p>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onViewReceipt(p, false)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#F4F5F7] hover:bg-neutral-200 text-xs font-semibold cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" /> View
                    </button>
                    <button
                      type="button"
                      onClick={() => onViewReceipt(p, true)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FF8A00] hover:bg-[#FFA02E] text-[#08090C] text-xs font-bold cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" /> Print
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
