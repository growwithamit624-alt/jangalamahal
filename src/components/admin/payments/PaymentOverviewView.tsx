import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  Clock,
  IndianRupee,
  Plus,
  Printer,
  TrendingUp,
  UserPlus,
  Users,
  Wallet,
} from 'lucide-react';
import {
  type EmiInstallmentRecord,
  type PaymentTransactionRecord,
  type StudentEnrollmentRecord,
  formatINR,
  formatShortDate,
  getTodayIso,
  resolveInstallmentStatus,
  roundMoney,
} from '../../../types/payments';
import type { AdminSectionId } from '../../../types/admin';

type DateRangeFilter = 'today' | 'this_week' | 'this_month' | 'last_month' | 'custom';

interface PaymentOverviewViewProps {
  enrollments: StudentEnrollmentRecord[];
  installments: EmiInstallmentRecord[];
  payments: PaymentTransactionRecord[];
  onRecordPayment: () => void;
  onAddStudent: () => void;
  onViewReceipt: (payment: PaymentTransactionRecord) => void;
  onNavigate: (section: AdminSectionId) => void;
}

export function PaymentOverviewView({
  enrollments,
  installments,
  payments,
  onRecordPayment,
  onAddStudent,
  onViewReceipt,
  onNavigate,
}: PaymentOverviewViewProps) {
  const todayIso = getTodayIso();
  const [rangeFilter, setRangeFilter] = useState<DateRangeFilter>('this_month');
  const [customFrom, setCustomFrom] = useState(todayIso.slice(0, 8) + '01');
  const [customTo, setCustomTo] = useState(todayIso);

  const dateBounds = useMemo(() => {
    const now = new Date();
    const toKey = (d: Date) =>
      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
        d.getDate()
      ).padStart(2, '0')}`;

    if (rangeFilter === 'today') {
      return { from: todayIso, to: todayIso, label: 'Today' };
    }
    if (rangeFilter === 'this_week') {
      const start = new Date(now);
      const day = start.getDay();
      start.setDate(start.getDate() - (day === 0 ? 6 : day - 1));
      return { from: toKey(start), to: todayIso, label: 'This Week' };
    }
    if (rangeFilter === 'last_month') {
      const first = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      const last = new Date(now.getFullYear(), now.getMonth(), 0);
      return { from: toKey(first), to: toKey(last), label: 'Last Month' };
    }
    if (rangeFilter === 'custom') {
      return {
        from: customFrom || '2000-01-01',
        to: customTo || '2099-12-31',
        label: 'Custom Range',
      };
    }
    const first = new Date(now.getFullYear(), now.getMonth(), 1);
    return { from: toKey(first), to: todayIso, label: 'This Month' };
  }, [rangeFilter, todayIso, customFrom, customTo]);

  const metrics = useMemo(() => {
    const activePayments = payments.filter((p) => p.paymentStatus !== 'REVERSED');
    const currentMonthPrefix = todayIso.slice(0, 7);

    let totalCourseFees = 0;
    let totalCollected = 0;
    let totalDue = 0;
    let pendingStudents = 0;

    for (const s of enrollments) {
      totalCourseFees = roundMoney(totalCourseFees + s.totalCourseFee);
      totalCollected = roundMoney(totalCollected + s.totalPaid);
      totalDue = roundMoney(totalDue + s.remainingDue);
      if (s.remainingDue > 0.01 && s.status !== 'dropped') {
        pendingStudents += 1;
      }
    }

    let thisMonthCollection = 0;
    const paidThisMonthSet = new Set<string>();
    let filteredCollection = 0;
    const filteredStudentsSet = new Set<string>();

    for (const p of activePayments) {
      if (p.paymentDate.startsWith(currentMonthPrefix)) {
        thisMonthCollection = roundMoney(thisMonthCollection + p.amount);
        paidThisMonthSet.add(p.studentDocId);
      }
      if (p.paymentDate >= dateBounds.from && p.paymentDate <= dateBounds.to) {
        filteredCollection = roundMoney(filteredCollection + p.amount);
        filteredStudentsSet.add(p.studentDocId);
      }
    }

    let overdueAmount = 0;
    let overdueCount = 0;
    let paidInstallments = 0;
    let dueInstallments = 0;
    let partialInstallments = 0;

    for (const inst of installments) {
      const st = resolveInstallmentStatus(inst, todayIso);
      const rem = roundMoney(Math.max(0, inst.amount - inst.paidAmount));
      if (st === 'PAID') paidInstallments += 1;
      else if (st === 'PARTIALLY PAID') partialInstallments += 1;
      else if (st === 'OVERDUE') {
        overdueCount += 1;
        overdueAmount = roundMoney(overdueAmount + rem);
      } else {
        dueInstallments += 1;
      }
    }

    return {
      totalStudents: enrollments.length,
      totalCourseFees,
      totalCollected,
      totalDue,
      thisMonthCollection,
      studentsPaidThisMonth: paidThisMonthSet.size,
      pendingStudents,
      overdueAmount,
      overdueCount,
      filteredCollection,
      filteredStudents: filteredStudentsSet.size,
      paidInstallments,
      dueInstallments,
      partialInstallments,
    };
  }, [enrollments, installments, payments, todayIso, dateBounds]);

  // Last 6 months collection series
  const monthlySeries = useMemo(() => {
    const now = new Date();
    const buckets: { key: string; label: string; total: number }[] = [];
    const map = new Map<string, number>();

    for (let i = 5; i >= 0; i -= 1) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      const label = d.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
      buckets.push({ key, label, total: 0 });
      map.set(key, buckets.length - 1);
    }

    for (const p of payments) {
      if (p.paymentStatus === 'REVERSED') continue;
      const monthKey = p.paymentDate.slice(0, 7);
      const idx = map.get(monthKey);
      if (idx !== undefined) {
        buckets[idx].total = roundMoney(buckets[idx].total + p.amount);
      }
    }
    return buckets;
  }, [payments]);

  const maxBar = Math.max(1000, ...monthlySeries.map((b) => b.total));
  const totalInstCount = Math.max(
    1,
    metrics.paidInstallments +
      metrics.dueInstallments +
      metrics.partialInstallments +
      metrics.overdueCount
  );

  const recentPayments = useMemo(
    () =>
      payments
        .filter((p) => p.paymentDate >= dateBounds.from && p.paymentDate <= dateBounds.to)
        .slice(0, 8),
    [payments, dateBounds]
  );

  const cards = [
    {
      label: 'Total Students Enrolled',
      value: String(metrics.totalStudents),
      sub: 'With payment profiles',
      icon: Users,
      tone: 'text-[#111318] bg-neutral-100',
    },
    {
      label: 'Total Course Fees',
      value: formatINR(metrics.totalCourseFees),
      sub: 'All enrolled fee plans',
      icon: Wallet,
      tone: 'text-[#111318] bg-neutral-100',
    },
    {
      label: 'Total Amount Collected',
      value: formatINR(metrics.totalCollected),
      sub:
        metrics.totalCourseFees > 0
          ? `${Math.round((metrics.totalCollected / metrics.totalCourseFees) * 100)}% collected`
          : '0% collected',
      icon: CheckCircle2,
      tone: 'text-emerald-700 bg-emerald-50',
    },
    {
      label: 'Total Amount Due',
      value: formatINR(metrics.totalDue),
      sub: 'Remaining balance payable',
      icon: Clock,
      tone: 'text-[#FF8A00] bg-orange-50',
    },
    {
      label: 'Payments Received This Month',
      value: formatINR(metrics.thisMonthCollection),
      sub: `Selected period: ${formatINR(metrics.filteredCollection)}`,
      icon: TrendingUp,
      tone: 'text-emerald-700 bg-emerald-50',
    },
    {
      label: 'Students Paid This Month',
      value: String(metrics.studentsPaidThisMonth),
      sub: `In ${dateBounds.label}: ${metrics.filteredStudents} student(s)`,
      icon: IndianRupee,
      tone: 'text-[#111318] bg-neutral-100',
    },
    {
      label: 'Students With Pending Payments',
      value: String(metrics.pendingStudents),
      sub: 'Active dues remaining',
      icon: Calendar,
      tone: 'text-orange-700 bg-orange-50',
    },
    {
      label: 'Overdue Payments',
      value: formatINR(metrics.overdueAmount),
      sub: `${metrics.overdueCount} overdue EMI(s)`,
      icon: AlertTriangle,
      tone: 'text-rose-700 bg-rose-50',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Action & Date Filter Bar */}
      <div className="bg-white border border-neutral-200 rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-[0_2px_10px_rgba(17,19,24,0.03)]">
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              ['today', 'Today'],
              ['this_week', 'This Week'],
              ['this_month', 'This Month'],
              ['last_month', 'Last Month'],
              ['custom', 'Custom Date Range'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setRangeFilter(id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                rangeFilter === id
                  ? 'bg-[#111318] text-white'
                  : 'bg-[#F4F5F7] text-[#52525B] hover:text-[#111318] hover:bg-neutral-200/70'
              }`}
            >
              {label}
            </button>
          ))}

          {rangeFilter === 'custom' && (
            <div className="flex flex-wrap items-center gap-2 pl-1">
              <input
                type="date"
                value={customFrom}
                onChange={(e) => setCustomFrom(e.target.value)}
                className="px-2.5 py-1.5 text-xs border border-neutral-300 rounded-lg"
              />
              <span className="text-xs text-neutral-500">to</span>
              <input
                type="date"
                value={customTo}
                onChange={(e) => setCustomTo(e.target.value)}
                className="px-2.5 py-1.5 text-xs border border-neutral-300 rounded-lg"
              />
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onAddStudent}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#111318] bg-[#F4F5F7] hover:bg-neutral-200 border border-neutral-200 rounded-xl cursor-pointer whitespace-nowrap"
          >
            <UserPlus className="w-3.5 h-3.5" />
            New Student Profile
          </button>
          <button
            type="button"
            onClick={onRecordPayment}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-[#08090C] bg-[#FF8A00] hover:bg-[#FFA02E] rounded-xl cursor-pointer whitespace-nowrap shadow-sm"
          >
            <Plus className="w-4 h-4" />
            RECORD NEW PAYMENT
          </button>
        </div>
      </div>

      {/* 8 Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="bg-white border border-neutral-200 rounded-2xl p-5 shadow-[0_2px_10px_rgba(17,19,24,0.03)] flex flex-col justify-between"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-xs font-semibold text-[#52525B]">{card.label}</p>
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${card.tone}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <p className="mt-3 text-2xl font-black text-[#111318] tracking-tight tabular-nums">
                {card.value}
              </p>
              <p className="mt-1 text-[11px] font-medium text-[#52525B]">{card.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Monthly Collection Chart */}
        <div className="lg:col-span-7 bg-white border border-neutral-200 rounded-2xl p-5 sm:p-6 shadow-[0_2px_10px_rgba(17,19,24,0.03)]">
          <div className="flex items-center justify-between gap-3 mb-5">
            <div>
              <h3 className="text-base font-bold text-[#111318]">Monthly Collection</h3>
              <p className="text-xs text-[#52525B]">Last 6 months of verified payments</p>
            </div>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full tabular-nums">
              {formatINR(monthlySeries.reduce((sum, b) => sum + b.total, 0))}
            </span>
          </div>

          <div className="grid grid-cols-6 gap-2 sm:gap-4 items-end h-52 pt-4 border-b border-neutral-200">
            {monthlySeries.map((b) => {
              const heightPct = b.total > 0 ? Math.max(8, Math.round((b.total / maxBar) * 100)) : 2;
              return (
                <div key={b.key} className="flex flex-col items-center justify-end h-full gap-2">
                  <span className="text-[10px] font-bold text-[#111318] tabular-nums truncate max-w-full">
                    {b.total > 0 ? `₹${Math.round(b.total / 1000 * 10) / 10}k` : '₹0'}
                  </span>
                  <div className="w-full max-w-[44px] h-36 bg-neutral-100 rounded-t-lg flex items-end overflow-hidden">
                    <div
                      className={`w-full rounded-t-lg transition-all duration-300 ${
                        b.total > 0 ? 'bg-[#FF8A00]' : 'bg-neutral-200'
                      }`}
                      style={{ height: `${heightPct}%` }}
                      title={`${b.label}: ${formatINR(b.total)}`}
                    />
                  </div>
                  <span className="text-[10px] font-semibold text-[#52525B] whitespace-nowrap">
                    {b.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Payment Status Breakdown Chart */}
        <div className="lg:col-span-5 bg-white border border-neutral-200 rounded-2xl p-5 sm:p-6 shadow-[0_2px_10px_rgba(17,19,24,0.03)] flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-[#111318]">EMI Payment Status</h3>
            <p className="text-xs text-[#52525B] mt-0.5">
              Live status across {installments.length} scheduled installments
            </p>
          </div>

          <div className="space-y-4 my-5">
            {[
              { label: 'Paid', count: metrics.paidInstallments, color: 'bg-emerald-600' },
              { label: 'Due', count: metrics.dueInstallments, color: 'bg-[#FF8A00]' },
              { label: 'Partially Paid', count: metrics.partialInstallments, color: 'bg-amber-500' },
              { label: 'Overdue', count: metrics.overdueCount, color: 'bg-rose-600' },
            ].map((row) => {
              const pct = installments.length > 0 ? Math.round((row.count / totalInstCount) * 100) : 0;
              return (
                <div key={row.label} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-[#111318]">{row.label}</span>
                    <span className="text-[#52525B] tabular-nums">
                      {row.count} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-neutral-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${row.color} transition-all duration-300`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onNavigate('payment-dues')}
            className="w-full py-2.5 rounded-xl bg-[#111318] hover:bg-[#1E222B] text-white text-xs font-semibold cursor-pointer transition-colors"
          >
            Open Due Payments
          </button>
        </div>
      </div>

      {/* Recent Payments in Selected Range */}
      <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-[0_2px_10px_rgba(17,19,24,0.03)]">
        <div className="px-5 py-4 border-b border-neutral-200 flex items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-[#111318]">
              Recent Payments ({dateBounds.label})
            </h3>
            <p className="text-xs text-[#52525B]">
              {recentPayments.length} transaction(s) matching selected date range
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('payment-history')}
            className="text-xs font-semibold text-[#FF8A00] hover:underline cursor-pointer"
          >
            View All History
          </button>
        </div>

        {recentPayments.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#52525B]">
            No payment transactions recorded in this period yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-[#F4F5F7] text-[#52525B] text-left">
                  <th className="px-4 py-3 font-semibold">Receipt</th>
                  <th className="px-4 py-3 font-semibold">Student</th>
                  <th className="px-4 py-3 font-semibold">Type</th>
                  <th className="px-4 py-3 font-semibold">Date</th>
                  <th className="px-4 py-3 font-semibold text-right">Amount</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold text-right">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {recentPayments.map((p) => (
                  <tr key={p.id} className="hover:bg-neutral-50">
                    <td className="px-4 py-3 font-bold text-[#111318] tabular-nums whitespace-nowrap">
                      {p.receiptNumber}
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-[#111318]">{p.studentName}</p>
                      <p className="text-[11px] text-[#52525B]">{p.studentId}</p>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {p.paymentType}
                      {p.installmentNumber > 0 ? ` #${p.installmentNumber}` : ''}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">{formatShortDate(p.paymentDate)}</td>
                    <td className="px-4 py-3 text-right font-bold tabular-nums text-[#111318] whitespace-nowrap">
                      {formatINR(p.amount)}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          p.paymentStatus === 'PAID'
                            ? 'bg-emerald-600 text-white'
                            : p.paymentStatus === 'REVERSED'
                              ? 'bg-neutral-200 text-neutral-600'
                              : 'bg-amber-500 text-white'
                        }`}
                      >
                        {p.paymentStatus}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onViewReceipt(p)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F4F5F7] hover:bg-neutral-200 text-[#111318] font-semibold cursor-pointer"
                      >
                        <Printer className="w-3 h-3" />
                        Print
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
