import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Clock,
  Inbox,
  MapPin,
  PhoneCall,
  Sparkles,
  TrendingUp,
  UserCheck,
  Users,
  XCircle,
} from 'lucide-react';
import {
  type AdminSectionId,
  ENQUIRY_STATUSES,
  type EnquiryRecord,
  type EnquiryStatus,
  STATUS_BADGE_STYLES,
  formatDisplayDate,
  formatIsoDateKey,
  toDateSafe,
} from '../../types/admin';

interface DashboardOverviewProps {
  enquiries: EnquiryRecord[];
  onSelectEnquiry: (enquiry: EnquiryRecord) => void;
  onNavigate: (section: AdminSectionId) => void;
}

const STATUS_CHART_COLORS: Record<EnquiryStatus, string> = {
  'New Enquiry': '#0EA5E9',
  Contacted: '#6366F1',
  'Follow-up Required': '#F59E0B',
  Interested: '#FF8A00',
  'Admission Confirmed': '#10B981',
  'Not Interested': '#F43F5E',
  Closed: '#9CA3AF',
};

export function DashboardOverview({
  enquiries,
  onSelectEnquiry,
  onNavigate,
}: DashboardOverviewProps) {
  const [trendMode, setTrendMode] = useState<'daily' | 'monthly'>('daily');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const now = useMemo(() => new Date(), []);
  const todayKey = formatIsoDateKey(now);
  const currentMonthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

  const kpis = useMemo(() => {
    let newCount = 0;
    let contactedCount = 0;
    let followUpCount = 0;
    let confirmedCount = 0;
    let notInterestedCount = 0;
    let todayCount = 0;
    let monthCount = 0;

    for (const e of enquiries) {
      if (e.status === 'New Enquiry') newCount += 1;
      else if (e.status === 'Contacted') contactedCount += 1;
      else if (e.status === 'Follow-up Required') followUpCount += 1;
      else if (e.status === 'Admission Confirmed') confirmedCount += 1;
      else if (e.status === 'Not Interested') notInterestedCount += 1;

      const d = toDateSafe(e.createdAt);
      if (d) {
        const dk = formatIsoDateKey(d);
        if (dk === todayKey) todayCount += 1;
        if (dk.startsWith(currentMonthKey)) monthCount += 1;
      }
    }

    return {
      total: enquiries.length,
      newCount,
      contactedCount,
      followUpCount,
      confirmedCount,
      notInterestedCount,
      todayCount,
      monthCount,
    };
  }, [enquiries, todayKey, currentMonthKey]);

  const trendSeries = useMemo(() => {
    if (trendMode === 'daily') {
      const buckets: { key: string; label: string; count: number }[] = [];
      const map = new Map<string, number>();
      for (let i = 13; i >= 0; i -= 1) {
        const d = new Date(now);
        d.setDate(now.getDate() - i);
        const key = formatIsoDateKey(d);
        const label = d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
        buckets.push({ key, label, count: 0 });
        map.set(key, buckets.length - 1);
      }
      for (const e of enquiries) {
        const d = toDateSafe(e.createdAt);
        if (!d) continue;
        const idx = map.get(formatIsoDateKey(d));
        if (idx !== undefined) buckets[idx].count += 1;
      }
      return buckets;
    }

    const buckets: { key: string; label: string; count: number }[] = [];
    const map = new Map<string, number>();
    for (let i = 5; i >= 0; i -= 1) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      const label = d.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
      buckets.push({ key, label, count: 0 });
      map.set(key, buckets.length - 1);
    }
    for (const e of enquiries) {
      const d = toDateSafe(e.createdAt);
      if (!d) continue;
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      const idx = map.get(key);
      if (idx !== undefined) buckets[idx].count += 1;
    }
    return buckets;
  }, [enquiries, now, trendMode]);

  const maxTrendValue = Math.max(1, ...trendSeries.map((b) => b.count));

  const statusBreakdown = useMemo(() => {
    const counts = new Map<EnquiryStatus, number>();
    ENQUIRY_STATUSES.forEach((st) => counts.set(st, 0));
    enquiries.forEach((e) => {
      counts.set(e.status, (counts.get(e.status) || 0) + 1);
    });
    return ENQUIRY_STATUSES.map((st) => ({
      status: st,
      count: counts.get(st) || 0,
      color: STATUS_CHART_COLORS[st],
    }));
  }, [enquiries]);

  const courseBreakdown = useMemo(() => {
    const map = new Map<string, number>();
    for (const e of enquiries) {
      const key = e.courseInterested || 'Unspecified';
      map.set(key, (map.get(key) || 0) + 1);
    }
    return Array.from(map.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
  }, [enquiries]);

  const districtBreakdown = useMemo(() => {
    const map = new Map<string, number>();
    for (const e of enquiries) {
      const key = e.district || 'Not Specified';
      map.set(key, (map.get(key) || 0) + 1);
    }
    return Array.from(map.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
  }, [enquiries]);

  const recentEnquiries = useMemo(() => enquiries.slice(0, 6), [enquiries]);
  const followUpQueue = useMemo(
    () =>
      enquiries
        .filter(
          (e) =>
            e.status === 'Follow-up Required' ||
            e.status === 'Interested' ||
            Boolean(e.followUpDate)
        )
        .filter((e) => e.status !== 'Admission Confirmed' && e.status !== 'Closed')
        .slice(0, 6),
    [enquiries]
  );

  const kpiCards = [
    {
      label: 'Total Enquiries',
      value: kpis.total,
      icon: Users,
      accent: 'text-[#111318] bg-neutral-100',
      onClick: () => onNavigate('all-enquiries'),
    },
    {
      label: 'New Enquiries',
      value: kpis.newCount,
      icon: Inbox,
      accent: 'text-sky-600 bg-sky-50',
      onClick: () => onNavigate('new-enquiries'),
    },
    {
      label: 'Contacted Enquiries',
      value: kpis.contactedCount,
      icon: PhoneCall,
      accent: 'text-indigo-600 bg-indigo-50',
      onClick: () => onNavigate('all-enquiries'),
    },
    {
      label: 'Follow-up Required',
      value: kpis.followUpCount,
      icon: CalendarClock,
      accent: 'text-amber-600 bg-amber-50',
      onClick: () => onNavigate('follow-ups'),
    },
    {
      label: 'Admission Confirmed',
      value: kpis.confirmedCount,
      icon: CheckCircle2,
      accent: 'text-emerald-600 bg-emerald-50',
      onClick: () => onNavigate('admissions'),
    },
    {
      label: 'Not Interested',
      value: kpis.notInterestedCount,
      icon: XCircle,
      accent: 'text-rose-600 bg-rose-50',
      onClick: () => onNavigate('all-enquiries'),
    },
    {
      label: "Today's Enquiries",
      value: kpis.todayCount,
      icon: Sparkles,
      accent: 'text-[#FF8A00] bg-orange-50',
      onClick: () => onNavigate('all-enquiries'),
    },
    {
      label: "This Month's Enquiries",
      value: kpis.monthCount,
      icon: TrendingUp,
      accent: 'text-[#111318] bg-neutral-100',
      onClick: () => onNavigate('reports'),
    },
  ];

  // SVG Donut ring geometry
  const donutTotal = Math.max(1, enquiries.length);
  const circumference = 2 * Math.PI * 52;
  let cumulativeOffset = 0;

  return (
    <div className="space-y-6">
      {/* 8 KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.label}
              type="button"
              onClick={card.onClick}
              className="text-left bg-white border border-neutral-200 hover:border-[#FF8A00]/60 rounded-2xl p-5 transition-all shadow-[0_2px_10px_rgba(17,19,24,0.03)] hover:shadow-[0_8px_24px_rgba(17,19,24,0.06)] cursor-pointer group"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-[#52525B]">{card.label}</p>
                  <p className="mt-2 text-2xl sm:text-3xl font-bold text-[#111318] tabular-nums tracking-tight">
                    {card.value}
                  </p>
                </div>
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${card.accent}`}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-neutral-100 flex items-center justify-between text-[11px] font-medium text-[#71717A] group-hover:text-[#FF8A00] transition-colors">
                <span>View records</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Charts Row: Trend + Status Donut */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Daily / Monthly Trend Bar Chart */}
        <div className="xl:col-span-7 bg-white border border-neutral-200 rounded-2xl p-5 sm:p-6 shadow-[0_2px_10px_rgba(17,19,24,0.03)]">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div>
              <h2 className="text-base font-bold text-[#111318]">Enquiry Volume Trend</h2>
              <p className="text-xs text-[#52525B]">
                {trendMode === 'daily'
                  ? 'Daily incoming enquiries over the past 14 days'
                  : 'Monthly incoming enquiries over the past 6 months'}
              </p>
            </div>
            <div className="inline-flex rounded-xl bg-[#F4F5F7] p-1 border border-neutral-200">
              <button
                type="button"
                onClick={() => setTrendMode('daily')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  trendMode === 'daily'
                    ? 'bg-white text-[#111318] shadow-xs'
                    : 'text-[#52525B] hover:text-[#111318]'
                }`}
              >
                Daily (14d)
              </button>
              <button
                type="button"
                onClick={() => setTrendMode('monthly')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  trendMode === 'monthly'
                    ? 'bg-white text-[#111318] shadow-xs'
                    : 'text-[#52525B] hover:text-[#111318]'
                }`}
              >
                Monthly (6m)
              </button>
            </div>
          </div>

          <div className="h-56 w-full flex items-end gap-1.5 sm:gap-2.5 pt-6 pb-2 border-b border-neutral-200 relative">
            {trendSeries.map((bucket, index) => {
              const heightPct = Math.round((bucket.count / maxTrendValue) * 100);
              const isHovered = hoveredIdx === index;
              return (
                <div
                  key={bucket.key}
                  onMouseEnter={() => setHoveredIdx(index)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className="flex-1 h-full flex flex-col justify-end items-center group relative"
                >
                  {isHovered && (
                    <div className="absolute -top-2 z-10 px-2 py-1 rounded-md bg-[#111318] text-white text-[10px] font-semibold whitespace-nowrap shadow-md tabular-nums">
                      {bucket.label}: {bucket.count}
                    </div>
                  )}
                  <div className="w-full max-w-[32px] h-[160px] flex items-end justify-center">
                    <div
                      style={{ height: `${bucket.count > 0 ? Math.max(8, heightPct) : 3}%` }}
                      className={`w-full rounded-t-md transition-all duration-300 ${
                        bucket.count > 0
                          ? isHovered
                            ? 'bg-[#111318]'
                            : 'bg-[#FF8A00]'
                          : 'bg-neutral-200'
                      }`}
                    />
                  </div>
                  <span className="mt-2 text-[10px] font-medium text-[#71717A] truncate max-w-full">
                    {trendMode === 'daily'
                      ? index % 2 === 0 || index === trendSeries.length - 1
                        ? bucket.label.split(' ')[0]
                        : ''
                      : bucket.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Status Distribution Donut */}
        <div className="xl:col-span-5 bg-white border border-neutral-200 rounded-2xl p-5 sm:p-6 shadow-[0_2px_10px_rgba(17,19,24,0.03)]">
          <div className="mb-4">
            <h2 className="text-base font-bold text-[#111318]">Status Breakdown</h2>
            <p className="text-xs text-[#52525B]">Current pipeline across all recorded enquiries</p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="relative w-36 h-36 shrink-0">
              <svg viewBox="0 0 140 140" className="w-full h-full -rotate-90">
                <circle
                  cx="70"
                  cy="70"
                  r="52"
                  fill="none"
                  stroke="#F4F5F7"
                  strokeWidth="18"
                />
                {enquiries.length > 0 &&
                  statusBreakdown.map((item) => {
                    if (item.count === 0) return null;
                    const segmentLen = (item.count / donutTotal) * circumference;
                    const dashArray = `${segmentLen} ${circumference - segmentLen}`;
                    const offset = -cumulativeOffset;
                    cumulativeOffset += segmentLen;
                    return (
                      <circle
                        key={item.status}
                        cx="70"
                        cy="70"
                        r="52"
                        fill="none"
                        stroke={item.color}
                        strokeWidth="18"
                        strokeDasharray={dashArray}
                        strokeDashoffset={offset}
                      />
                    );
                  })}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-xl font-bold text-[#111318] tabular-nums">
                  {enquiries.length}
                </span>
                <span className="text-[10px] font-medium uppercase tracking-wider text-[#71717A]">
                  Total
                </span>
              </div>
            </div>

            <div className="flex-1 w-full space-y-2">
              {statusBreakdown.map((item) => (
                <div key={item.status} className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2 text-[#111318] font-medium">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: item.color }}
                    />
                    {item.status}
                  </span>
                  <span className="font-semibold text-[#111318] tabular-nums">{item.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Course Popularity & District Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-neutral-200 rounded-2xl p-5 sm:p-6 shadow-[0_2px_10px_rgba(17,19,24,0.03)]">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-bold text-[#111318]">Course Demand</h2>
              <p className="text-xs text-[#52525B]">Enquiries grouped by selected program</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('reports')}
              className="text-xs font-semibold text-[#FF8A00] hover:underline cursor-pointer"
            >
              Full Report
            </button>
          </div>
          {courseBreakdown.length === 0 ? (
            <p className="text-xs text-[#71717A] py-6 text-center">
              Course distribution will populate automatically as enquiries arrive.
            </p>
          ) : (
            <div className="space-y-3.5">
              {courseBreakdown.map((item) => {
                const pct = Math.round((item.count / Math.max(1, enquiries.length)) * 100);
                return (
                  <div key={item.name} className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-[#111318] truncate">{item.name}</span>
                      <span className="font-semibold text-[#111318] tabular-nums shrink-0">
                        {item.count} ({pct}%)
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-[#F4F5F7] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#FF8A00]"
                        style={{ width: `${Math.max(4, pct)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="bg-white border border-neutral-200 rounded-2xl p-5 sm:p-6 shadow-[0_2px_10px_rgba(17,19,24,0.03)]">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-bold text-[#111318]">Location / District Reach</h2>
              <p className="text-xs text-[#52525B]">Enquiries by student district</p>
            </div>
            <MapPin className="w-4 h-4 text-[#FF8A00]" aria-hidden="true" />
          </div>
          {districtBreakdown.length === 0 ? (
            <p className="text-xs text-[#71717A] py-6 text-center">
              District statistics will appear once enquiries are recorded.
            </p>
          ) : (
            <div className="space-y-3.5">
              {districtBreakdown.map((item) => {
                const pct = Math.round((item.count / Math.max(1, enquiries.length)) * 100);
                return (
                  <div key={item.name} className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-[#111318] truncate">{item.name}</span>
                      <span className="font-semibold text-[#111318] tabular-nums shrink-0">
                        {item.count} ({pct}%)
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-[#F4F5F7] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#111318]"
                        style={{ width: `${Math.max(4, pct)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Row: Recent Enquiries & Pending Follow-ups */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Enquiries */}
        <div className="bg-white border border-neutral-200 rounded-2xl p-5 sm:p-6 shadow-[0_2px_10px_rgba(17,19,24,0.03)]">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#FF8A00]" aria-hidden="true" />
              <h2 className="text-base font-bold text-[#111318]">Recent Enquiries</h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('all-enquiries')}
              className="text-xs font-semibold text-[#FF8A00] hover:underline cursor-pointer"
            >
              View All
            </button>
          </div>

          {recentEnquiries.length === 0 ? (
            <p className="text-xs text-[#71717A] py-8 text-center">
              No enquiries yet. Website submissions will appear here in real time.
            </p>
          ) : (
            <div className="divide-y divide-neutral-100">
              {recentEnquiries.map((enq) => {
                const badge = STATUS_BADGE_STYLES[enq.status];
                return (
                  <button
                    key={enq.id}
                    type="button"
                    onClick={() => onSelectEnquiry(enq)}
                    className="w-full text-left py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3 hover:bg-neutral-50/80 px-2 -mx-2 rounded-xl transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#111318] truncate">
                        {enq.studentName}
                      </p>
                      <p className="text-xs text-[#52525B] truncate">
                        {enq.courseInterested} • {enq.mobileNumber}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-semibold rounded-md border ${badge.bg} ${badge.text} ${badge.border}`}
                      >
                        {enq.status}
                      </span>
                      <p className="text-[10px] text-[#71717A] mt-1 tabular-nums">
                        {formatDisplayDate(enq.createdAt, false)}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Pending Follow-ups */}
        <div className="bg-white border border-neutral-200 rounded-2xl p-5 sm:p-6 shadow-[0_2px_10px_rgba(17,19,24,0.03)]">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-[#FF8A00]" aria-hidden="true" />
              <h2 className="text-base font-bold text-[#111318]">Pending Follow-ups</h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('follow-ups')}
              className="text-xs font-semibold text-[#FF8A00] hover:underline cursor-pointer"
            >
              Open Queue
            </button>
          </div>

          {followUpQueue.length === 0 ? (
            <p className="text-xs text-[#71717A] py-8 text-center">
              No pending follow-ups right now. Mark an enquiry as Follow-up Required or set a
              follow-up date to track it here.
            </p>
          ) : (
            <div className="divide-y divide-neutral-100">
              {followUpQueue.map((enq) => (
                <button
                  key={enq.id}
                  type="button"
                  onClick={() => onSelectEnquiry(enq)}
                  className="w-full text-left py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3 hover:bg-neutral-50/80 px-2 -mx-2 rounded-xl transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#111318] truncate">
                      {enq.studentName}
                    </p>
                    <p className="text-xs text-[#52525B] truncate">
                      {enq.assignedStaffName ? `Assigned: ${enq.assignedStaffName}` : 'Unassigned'}{' '}
                      • {enq.courseInterested}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="inline-block px-2 py-0.5 text-[11px] font-semibold rounded-md bg-amber-50 text-amber-800 border border-amber-200 tabular-nums">
                      {enq.followUpDate || enq.status}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
