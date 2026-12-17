import { useMemo } from 'react';
import { Download } from 'lucide-react';
import type { EnquiryRecord } from '../../types/admin';
import { exportEnquiriesToCsv } from '../../lib/adminFirestore';

interface ReportsAnalyticsViewProps {
  enquiries: EnquiryRecord[];
}

export function ReportsAnalyticsView({ enquiries }: ReportsAnalyticsViewProps) {
  const courseStats = useMemo(() => {
    const map = new Map<
      string,
      { total: number; followUp: number; confirmed: number; notInterested: number }
    >();
    for (const e of enquiries) {
      const key = e.courseInterested || 'Unspecified';
      const entry = map.get(key) || {
        total: 0,
        followUp: 0,
        confirmed: 0,
        notInterested: 0,
      };
      entry.total += 1;
      if (e.status === 'Follow-up Required' || e.status === 'Interested') entry.followUp += 1;
      if (e.status === 'Admission Confirmed') entry.confirmed += 1;
      if (e.status === 'Not Interested') entry.notInterested += 1;
      map.set(key, entry);
    }
    return Array.from(map.entries())
      .map(([course, data]) => ({
        course,
        ...data,
        conversionRate: data.total > 0 ? Math.round((data.confirmed / data.total) * 100) : 0,
      }))
      .sort((a, b) => b.total - a.total);
  }, [enquiries]);

  const sourceStats = useMemo(() => {
    const map = new Map<string, { total: number; confirmed: number }>();
    for (const e of enquiries) {
      const key = e.source || 'Website Admission Form';
      const entry = map.get(key) || { total: 0, confirmed: 0 };
      entry.total += 1;
      if (e.status === 'Admission Confirmed') entry.confirmed += 1;
      map.set(key, entry);
    }
    return Array.from(map.entries())
      .map(([source, data]) => ({
        source,
        ...data,
        conversionRate: data.total > 0 ? Math.round((data.confirmed / data.total) * 100) : 0,
      }))
      .sort((a, b) => b.total - a.total);
  }, [enquiries]);

  const staffStats = useMemo(() => {
    const map = new Map<string, { total: number; confirmed: number; followUp: number }>();
    for (const e of enquiries) {
      const key = e.assignedStaffName || 'Unassigned';
      const entry = map.get(key) || { total: 0, confirmed: 0, followUp: 0 };
      entry.total += 1;
      if (e.status === 'Admission Confirmed') entry.confirmed += 1;
      if (e.status === 'Follow-up Required' || e.status === 'Interested') entry.followUp += 1;
      map.set(key, entry);
    }
    return Array.from(map.entries())
      .map(([staff, data]) => ({ staff, ...data }))
      .sort((a, b) => b.total - a.total);
  }, [enquiries]);

  const confirmedOnly = useMemo(
    () => enquiries.filter((e) => e.status === 'Admission Confirmed'),
    [enquiries]
  );

  const followUpsOnly = useMemo(
    () =>
      enquiries.filter(
        (e) =>
          (e.status === 'Follow-up Required' || e.status === 'Interested' || Boolean(e.followUpDate)) &&
          e.status !== 'Admission Confirmed' &&
          e.status !== 'Closed'
      ),
    [enquiries]
  );

  return (
    <div className="space-y-6">
      {/* Quick Exports */}
      <div className="bg-white border border-neutral-200 rounded-2xl p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 shadow-[0_2px_10px_rgba(17,19,24,0.03)]">
        <div>
          <h2 className="text-base font-bold text-[#111318]">Excel / CSV Data Exports</h2>
          <p className="text-xs text-[#52525B] mt-0.5">
            Download UTF-8 formatted spreadsheets compatible with Microsoft Excel and Google Sheets.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={enquiries.length === 0}
            onClick={() => exportEnquiriesToCsv(enquiries, 'jda-all-enquiries')}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#111318] hover:bg-black disabled:opacity-40 rounded-xl cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#FF8A00]" />
            Export All ({enquiries.length})
          </button>
          <button
            type="button"
            disabled={followUpsOnly.length === 0}
            onClick={() => exportEnquiriesToCsv(followUpsOnly, 'jda-follow-ups')}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#111318] bg-[#F4F5F7] hover:bg-neutral-200 border border-neutral-200 disabled:opacity-40 rounded-xl cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-amber-600" />
            Follow-ups ({followUpsOnly.length})
          </button>
          <button
            type="button"
            disabled={confirmedOnly.length === 0}
            onClick={() => exportEnquiriesToCsv(confirmedOnly, 'jda-confirmed-admissions')}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#08090C] bg-[#FF8A00] hover:bg-[#FFA02E] disabled:opacity-40 rounded-xl cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Admissions ({confirmedOnly.length})
          </button>
        </div>
      </div>

      {/* Course Conversion Table */}
      <div className="bg-white border border-neutral-200 rounded-2xl shadow-[0_2px_10px_rgba(17,19,24,0.03)] overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-neutral-200">
          <h2 className="text-base font-bold text-[#111318]">Course Performance &amp; Conversion</h2>
          <p className="text-xs text-[#52525B] mt-0.5">
            Enquiry volume and admission conversion rate broken down by program
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#F8F9FA] border-b border-neutral-200 text-[11px] font-semibold uppercase tracking-wider text-[#52525B]">
                <th className="py-3 px-4">Course</th>
                <th className="py-3 px-4">Total Enquiries</th>
                <th className="py-3 px-4">Active Follow-ups</th>
                <th className="py-3 px-4">Confirmed Admissions</th>
                <th className="py-3 px-4">Not Interested</th>
                <th className="py-3 px-4">Conversion Rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {courseStats.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-[#71717A]">
                    No enquiry data available yet.
                  </td>
                </tr>
              ) : (
                courseStats.map((row) => (
                  <tr key={row.course}>
                    <td className="py-3.5 px-4 font-semibold text-[#111318]">{row.course}</td>
                    <td className="py-3.5 px-4 tabular-nums">{row.total}</td>
                    <td className="py-3.5 px-4 tabular-nums text-amber-700">{row.followUp}</td>
                    <td className="py-3.5 px-4 tabular-nums font-semibold text-emerald-700">
                      {row.confirmed}
                    </td>
                    <td className="py-3.5 px-4 tabular-nums text-rose-600">{row.notInterested}</td>
                    <td className="py-3.5 px-4 tabular-nums font-bold text-[#111318]">
                      {row.conversionRate}%
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Source & Staff Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-neutral-200 rounded-2xl shadow-[0_2px_10px_rgba(17,19,24,0.03)] overflow-hidden">
          <div className="p-5 border-b border-neutral-200">
            <h3 className="text-base font-bold text-[#111318]">Enquiry Source Performance</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#F8F9FA] border-b border-neutral-200 text-[11px] font-semibold uppercase text-[#52525B]">
                  <th className="py-3 px-4">Source</th>
                  <th className="py-3 px-4">Enquiries</th>
                  <th className="py-3 px-4">Admissions</th>
                  <th className="py-3 px-4">Conv. %</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {sourceStats.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-6 text-center text-[#71717A]">
                      No records yet.
                    </td>
                  </tr>
                ) : (
                  sourceStats.map((row) => (
                    <tr key={row.source}>
                      <td className="py-3 px-4 font-medium text-[#111318]">{row.source}</td>
                      <td className="py-3 px-4 tabular-nums">{row.total}</td>
                      <td className="py-3 px-4 tabular-nums text-emerald-700 font-semibold">
                        {row.confirmed}
                      </td>
                      <td className="py-3 px-4 tabular-nums font-bold">{row.conversionRate}%</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white border border-neutral-200 rounded-2xl shadow-[0_2px_10px_rgba(17,19,24,0.03)] overflow-hidden">
          <div className="p-5 border-b border-neutral-200">
            <h3 className="text-base font-bold text-[#111318]">Staff Assignment Workload</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#F8F9FA] border-b border-neutral-200 text-[11px] font-semibold uppercase text-[#52525B]">
                  <th className="py-3 px-4">Staff Member</th>
                  <th className="py-3 px-4">Assigned</th>
                  <th className="py-3 px-4">Follow-ups</th>
                  <th className="py-3 px-4">Admissions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {staffStats.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-6 text-center text-[#71717A]">
                      No records yet.
                    </td>
                  </tr>
                ) : (
                  staffStats.map((row) => (
                    <tr key={row.staff}>
                      <td className="py-3 px-4 font-medium text-[#111318]">{row.staff}</td>
                      <td className="py-3 px-4 tabular-nums">{row.total}</td>
                      <td className="py-3 px-4 tabular-nums text-amber-700">{row.followUp}</td>
                      <td className="py-3 px-4 tabular-nums text-emerald-700 font-semibold">
                        {row.confirmed}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
