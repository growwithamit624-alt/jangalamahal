import { useMemo, useState } from 'react';
import { Eye, History, IndianRupee, Printer, Search } from 'lucide-react';
import {
  type EmiInstallmentRecord,
  INSTALLMENT_STATUS_STYLES,
  type InstallmentStatus,
  type PaymentTransactionRecord,
  type StudentEnrollmentRecord,
  formatINR,
  formatShortDate,
  getTodayIso,
  resolveInstallmentStatus,
  roundMoney,
} from '../../../types/payments';

type DueFilterMode = 'all' | 'this_month' | 'overdue' | 'partial';

interface DuePaymentsViewProps {
  enrollments: StudentEnrollmentRecord[];
  installments: EmiInstallmentRecord[];
  payments: PaymentTransactionRecord[];
  onViewStudent: (student: StudentEnrollmentRecord) => void;
  onViewHistory: (studentQuery: string) => void;
  onRecordPayment: (studentDocId: string, installmentId?: string) => void;
  onPrintReceipt: (payment: PaymentTransactionRecord) => void;
}

export function DuePaymentsView({
  enrollments,
  installments,
  payments,
  onViewStudent,
  onViewHistory,
  onRecordPayment,
  onPrintReceipt,
}: DuePaymentsViewProps) {
  const todayIso = getTodayIso();
  const currentMonth = todayIso.slice(0, 7);

  const [query, setQuery] = useState('');
  const [filterMode, setFilterMode] = useState<DueFilterMode>('all');
  const [courseFilter, setCourseFilter] = useState('all');
  const [dueDateFrom, setDueDateFrom] = useState('');
  const [dueDateTo, setDueDateTo] = useState('');

  const courseOptions = useMemo(
    () => Array.from(new Set(enrollments.map((s) => s.courseName))).filter(Boolean),
    [enrollments]
  );

  const dueRows = useMemo(() => {
    return enrollments
      .filter((s) => s.remainingDue > 0.01 && s.status !== 'dropped')
      .map((student) => {
        const stuInsts = installments
          .filter((i) => i.studentDocId === student.id)
          .sort((a, b) => a.dueDate.localeCompare(b.dueDate));

        let overdueAmount = 0;
        let hasPartial = false;
        let dueThisMonth = false;
        let nextDueInst: EmiInstallmentRecord | undefined;

        for (const inst of stuInsts) {
          const st = resolveInstallmentStatus(inst, todayIso);
          if (st !== 'PAID') {
            if (!nextDueInst) nextDueInst = inst;
            if (inst.dueDate.startsWith(currentMonth)) dueThisMonth = true;
            if (st === 'OVERDUE') {
              overdueAmount = roundMoney(overdueAmount + Math.max(0, inst.amount - inst.paidAmount));
            }
            if (st === 'PARTIALLY PAID') hasPartial = true;
          }
        }

        const displayStatus: InstallmentStatus =
          overdueAmount > 0 ? 'OVERDUE' : hasPartial ? 'PARTIALLY PAID' : 'DUE';

        const lastReceipt = payments.find(
          (p) => p.studentDocId === student.id && p.paymentStatus !== 'REVERSED'
        );

        return {
          student,
          nextDueInst,
          overdueAmount,
          dueThisMonth,
          hasPartial,
          displayStatus,
          lastReceipt,
        };
      });
  }, [enrollments, installments, payments, todayIso, currentMonth]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return dueRows.filter((row) => {
      if (filterMode === 'this_month' && !row.dueThisMonth) return false;
      if (filterMode === 'overdue' && row.overdueAmount <= 0) return false;
      if (filterMode === 'partial' && !row.hasPartial) return false;
      if (courseFilter !== 'all' && row.student.courseName !== courseFilter) return false;
      if (dueDateFrom && (!row.nextDueInst || row.nextDueInst.dueDate < dueDateFrom)) return false;
      if (dueDateTo && (!row.nextDueInst || row.nextDueInst.dueDate > dueDateTo)) return false;
      if (!q) return true;
      return (
        row.student.studentName.toLowerCase().includes(q) ||
        row.student.studentId.toLowerCase().includes(q) ||
        row.student.mobileNumber.toLowerCase().includes(q) ||
        row.student.courseName.toLowerCase().includes(q)
      );
    });
  }, [dueRows, filterMode, courseFilter, dueDateFrom, dueDateTo, query]);

  const totalPendingShown = filtered.reduce((sum, r) => roundMoney(sum + r.student.remainingDue), 0);
  const totalOverdueShown = filtered.reduce((sum, r) => roundMoney(sum + r.overdueAmount), 0);

  return (
    <div className="space-y-5">
      {/* Filters */}
      <div className="bg-white border border-neutral-200 rounded-2xl p-4 sm:p-5 space-y-3 shadow-[0_2px_10px_rgba(17,19,24,0.03)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['all', 'All Due'],
                ['this_month', 'Due This Month'],
                ['overdue', 'Overdue'],
                ['partial', 'Partially Paid'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setFilterMode(id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
                  filterMode === id
                    ? 'bg-[#111318] text-white'
                    : 'bg-[#F4F5F7] text-[#52525B] hover:text-[#111318]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 text-xs font-bold">
            <span className="px-3 py-1 rounded-full bg-orange-50 text-orange-700 border border-orange-200 tabular-nums">
              Due: {formatINR(totalPendingShown)}
            </span>
            <span className="px-3 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200 tabular-nums">
              Overdue: {formatINR(totalOverdueShown)}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search student, ID, mobile..."
              className="w-full min-h-[38px] pl-9 pr-3 py-1.5 text-xs border border-neutral-300 rounded-xl"
            />
          </div>
          <select
            value={courseFilter}
            onChange={(e) => setCourseFilter(e.target.value)}
            className="min-h-[38px] px-3 py-1.5 text-xs border border-neutral-300 rounded-xl bg-white"
          >
            <option value="all">All Courses</option>
            {courseOptions.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <input
            type="date"
            value={dueDateFrom}
            onChange={(e) => setDueDateFrom(e.target.value)}
            className="min-h-[38px] px-3 py-1.5 text-xs border border-neutral-300 rounded-xl"
            aria-label="Next due date from"
          />
          <input
            type="date"
            value={dueDateTo}
            onChange={(e) => setDueDateTo(e.target.value)}
            className="min-h-[38px] px-3 py-1.5 text-xs border border-neutral-300 rounded-xl"
            aria-label="Next due date to"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-[0_2px_10px_rgba(17,19,24,0.03)]">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-sm text-[#52525B]">
            No students with outstanding dues match the selected filters.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-[#111318] text-white text-left">
                  <th className="px-4 py-3 font-semibold">Student</th>
                  <th className="px-4 py-3 font-semibold">Course</th>
                  <th className="px-4 py-3 font-semibold text-right">Total Fee</th>
                  <th className="px-4 py-3 font-semibold text-right">Total Paid</th>
                  <th className="px-4 py-3 font-semibold text-right">Remaining Due</th>
                  <th className="px-4 py-3 font-semibold">Next Due Date</th>
                  <th className="px-4 py-3 font-semibold text-right">Overdue</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {filtered.map((row) => {
                  const st = INSTALLMENT_STATUS_STYLES[row.displayStatus];
                  return (
                    <tr key={row.student.id} className="hover:bg-neutral-50">
                      <td className="px-4 py-3">
                        <p className="font-semibold text-[#111318]">{row.student.studentName}</p>
                        <p className="text-[11px] text-[#52525B] tabular-nums">
                          {row.student.studentId} · {row.student.mobileNumber}
                        </p>
                      </td>
                      <td className="px-4 py-3 text-[#52525B]">{row.student.courseName}</td>
                      <td className="px-4 py-3 text-right tabular-nums whitespace-nowrap">
                        {formatINR(row.student.totalCourseFee)}
                      </td>
                      <td className="px-4 py-3 text-right font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                        {formatINR(row.student.totalPaid)}
                      </td>
                      <td className="px-4 py-3 text-right font-bold text-orange-700 tabular-nums whitespace-nowrap">
                        {formatINR(row.student.remainingDue)}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        {row.nextDueInst ? formatShortDate(row.nextDueInst.dueDate) : '—'}
                      </td>
                      <td className="px-4 py-3 text-right font-bold text-rose-700 tabular-nums whitespace-nowrap">
                        {row.overdueAmount > 0 ? formatINR(row.overdueAmount) : '₹0'}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${st.bg} ${st.text} ${st.border}`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
                          {row.displayStatus}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => onViewStudent(row.student)}
                            className="p-1.5 rounded-lg bg-[#F4F5F7] hover:bg-neutral-200 cursor-pointer"
                            title="View Student"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onViewHistory(row.student.studentId)}
                            className="p-1.5 rounded-lg bg-[#F4F5F7] hover:bg-neutral-200 cursor-pointer"
                            title="View Payment History"
                          >
                            <History className="w-3.5 h-3.5" />
                          </button>
                          {row.lastReceipt && (
                            <button
                              type="button"
                              onClick={() => onPrintReceipt(row.lastReceipt!)}
                              className="p-1.5 rounded-lg bg-[#F4F5F7] hover:bg-neutral-200 cursor-pointer"
                              title="Print Previous Receipt"
                            >
                              <Printer className="w-3.5 h-3.5" />
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => onRecordPayment(row.student.id, row.nextDueInst?.id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#FF8A00] hover:bg-[#FFA02E] text-[#08090C] font-bold cursor-pointer"
                          >
                            <IndianRupee className="w-3 h-3" /> Pay
                          </button>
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
