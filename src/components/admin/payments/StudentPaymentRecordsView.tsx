import { useMemo, useState } from 'react';
import { Eye, IndianRupee, Plus, Search, UserPlus } from 'lucide-react';
import {
  type EmiInstallmentRecord,
  type StudentEnrollmentRecord,
  formatINR,
  formatShortDate,
  resolveInstallmentStatus,
} from '../../../types/payments';

interface StudentPaymentRecordsViewProps {
  enrollments: StudentEnrollmentRecord[];
  installments: EmiInstallmentRecord[];
  onAddStudent: () => void;
  onSelectStudent: (student: StudentEnrollmentRecord) => void;
  onRecordPayment: (studentDocId?: string) => void;
}

export function StudentPaymentRecordsView({
  enrollments,
  installments,
  onAddStudent,
  onSelectStudent,
  onRecordPayment,
}: StudentPaymentRecordsViewProps) {
  const [query, setQuery] = useState('');
  const [courseFilter, setCourseFilter] = useState('all');

  const courseList = useMemo(
    () => Array.from(new Set(enrollments.map((s) => s.courseName))).filter(Boolean),
    [enrollments]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return enrollments.filter((s) => {
      if (courseFilter !== 'all' && s.courseName !== courseFilter) return false;
      if (!q) return true;
      return (
        s.studentName.toLowerCase().includes(q) ||
        s.studentId.toLowerCase().includes(q) ||
        s.mobileNumber.toLowerCase().includes(q) ||
        s.courseName.toLowerCase().includes(q)
      );
    });
  }, [enrollments, query, courseFilter]);

  const nextDueByStudent = useMemo(() => {
    const map = new Map<string, string>();
    const sorted = [...installments].sort((a, b) => a.dueDate.localeCompare(b.dueDate));
    for (const inst of sorted) {
      if (resolveInstallmentStatus(inst) !== 'PAID' && !map.has(inst.studentDocId)) {
        map.set(inst.studentDocId, inst.dueDate);
      }
    }
    return map;
  }, [installments]);

  return (
    <div className="space-y-5">
      <div className="bg-white border border-neutral-200 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 shadow-[0_2px_10px_rgba(17,19,24,0.03)]">
        <div className="flex flex-wrap items-center gap-2.5 flex-1 min-w-[240px]">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, Student ID, mobile..."
              className="w-full min-h-[40px] pl-9 pr-3 py-2 text-sm border border-neutral-300 rounded-xl"
            />
          </div>
          <select
            value={courseFilter}
            onChange={(e) => setCourseFilter(e.target.value)}
            className="min-h-[40px] px-3 py-2 text-xs font-medium border border-neutral-300 rounded-xl bg-white"
          >
            <option value="all">All Courses</option>
            {courseList.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onAddStudent}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#111318] bg-[#F4F5F7] hover:bg-neutral-200 border border-neutral-200 rounded-xl cursor-pointer whitespace-nowrap"
          >
            <UserPlus className="w-4 h-4" />
            Enroll Student
          </button>
          <button
            type="button"
            onClick={() => onRecordPayment()}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-[#08090C] bg-[#FF8A00] hover:bg-[#FFA02E] rounded-xl cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            RECORD NEW PAYMENT
          </button>
        </div>
      </div>

      <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-[0_2px_10px_rgba(17,19,24,0.03)]">
        {filtered.length === 0 ? (
          <div className="p-12 text-center space-y-2">
            <p className="text-sm font-semibold text-[#111318]">No student payment records found</p>
            <p className="text-xs text-[#52525B]">
              Click <strong>Enroll Student</strong> above to create a payment profile and auto-generate EMI installments.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-[#111318] text-white text-left">
                  <th className="px-4 py-3 font-semibold">Student ID</th>
                  <th className="px-4 py-3 font-semibold">Student</th>
                  <th className="px-4 py-3 font-semibold">Course</th>
                  <th className="px-4 py-3 font-semibold text-right">Total Fee</th>
                  <th className="px-4 py-3 font-semibold text-right">Paid</th>
                  <th className="px-4 py-3 font-semibold text-right">Remaining</th>
                  <th className="px-4 py-3 font-semibold">EMI Plan</th>
                  <th className="px-4 py-3 font-semibold">Next Due</th>
                  <th className="px-4 py-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {filtered.map((s) => {
                  const nextDue = nextDueByStudent.get(s.id);
                  return (
                    <tr key={s.id} className="hover:bg-neutral-50">
                      <td className="px-4 py-3 font-bold text-[#111318] tabular-nums whitespace-nowrap">
                        {s.studentId}
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-semibold text-[#111318]">{s.studentName}</p>
                        <p className="text-[11px] text-[#52525B] tabular-nums">{s.mobileNumber}</p>
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-medium text-[#111318]">{s.courseName}</p>
                        <p className="text-[11px] text-[#52525B]">{s.courseDuration}</p>
                      </td>
                      <td className="px-4 py-3 text-right font-semibold tabular-nums whitespace-nowrap">
                        {formatINR(s.totalCourseFee)}
                      </td>
                      <td className="px-4 py-3 text-right font-bold text-emerald-700 tabular-nums whitespace-nowrap">
                        {formatINR(s.totalPaid)}
                      </td>
                      <td className="px-4 py-3 text-right font-bold text-orange-700 tabular-nums whitespace-nowrap">
                        {formatINR(s.remainingDue)}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-[#52525B]">
                        {s.emiCount > 0 ? `${s.emiCount} × ${formatINR(s.monthlyEmiAmount)}` : 'One-Time'}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        {nextDue ? formatShortDate(nextDue) : s.remainingDue <= 0 ? 'Paid Full' : '—'}
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onSelectStudent(s)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#F4F5F7] hover:bg-neutral-200 text-[#111318] font-semibold cursor-pointer"
                          >
                            <Eye className="w-3 h-3" /> View
                          </button>
                          <button
                            type="button"
                            onClick={() => onRecordPayment(s.id)}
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
