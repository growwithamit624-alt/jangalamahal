import { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Filter,
  MessageCircle,
  Phone,
  RotateCcw,
  Search,
} from 'lucide-react';
import {
  ENQUIRY_STATUSES,
  type EnquiryRecord,
  type EnquiryStatus,
  STATUS_BADGE_STYLES,
  formatDisplayDate,
  formatIsoDateKey,
  formatTelHref,
  formatWhatsAppUrl,
  toDateSafe,
} from '../../types/admin';
import {
  type ActorIdentity,
  exportEnquiriesToCsv,
  updateEnquiryRecord,
} from '../../lib/adminFirestore';

export type EnquiryViewPreset = 'all' | 'new' | 'follow-ups' | 'admissions';

interface EnquiriesViewProps {
  preset: EnquiryViewPreset;
  enquiries: EnquiryRecord[];
  courseOptions: string[];
  actor: ActorIdentity;
  onSelectEnquiry: (enquiry: EnquiryRecord) => void;
  onFeedback: (msg: string, type?: 'success' | 'error') => void;
}

const PAGE_SIZE = 12;

export function EnquiriesView({
  preset,
  enquiries,
  courseOptions,
  actor,
  onSelectEnquiry,
  onFeedback,
}: EnquiriesViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [courseFilter, setCourseFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [districtFilter, setDistrictFilter] = useState('ALL');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest' | 'name'>('newest');
  const [page, setPage] = useState(1);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    setPage(1);
    setStatusFilter('ALL');
  }, [preset]);

  const allObservedCourses = useMemo(() => {
    const set = new Set<string>(courseOptions);
    enquiries.forEach((e) => {
      if (e.courseInterested) set.add(e.courseInterested);
    });
    return Array.from(set);
  }, [courseOptions, enquiries]);

  const allObservedDistricts = useMemo(() => {
    const set = new Set<string>();
    enquiries.forEach((e) => {
      if (e.district) set.add(e.district);
    });
    return Array.from(set).sort();
  }, [enquiries]);

  const filteredEnquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = enquiries.filter((e) => {
      if (preset === 'new' && e.status !== 'New Enquiry') return false;
      if (
        preset === 'follow-ups' &&
        e.status !== 'Follow-up Required' &&
        e.status !== 'Interested' &&
        !e.followUpDate
      ) {
        return false;
      }
      if (preset === 'follow-ups' && (e.status === 'Admission Confirmed' || e.status === 'Closed')) {
        return false;
      }
      if (preset === 'admissions' && e.status !== 'Admission Confirmed') return false;

      if (q) {
        const hay = `${e.studentName} ${e.mobileNumber} ${e.whatsappNumber} ${e.email} ${e.guardianName}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      if (courseFilter !== 'ALL' && e.courseInterested !== courseFilter) return false;
      if (statusFilter !== 'ALL' && e.status !== statusFilter) return false;
      if (districtFilter !== 'ALL' && (e.district || '') !== districtFilter) return false;

      if (dateFrom || dateTo) {
        const d = toDateSafe(e.createdAt);
        if (!d) return false;
        const iso = formatIsoDateKey(d);
        if (dateFrom && iso < dateFrom) return false;
        if (dateTo && iso > dateTo) return false;
      }

      return true;
    });

    const sorted = [...list];
    if (sortOrder === 'oldest') {
      sorted.sort((a, b) => {
        const ta = toDateSafe(a.createdAt)?.getTime() ?? 0;
        const tb = toDateSafe(b.createdAt)?.getTime() ?? 0;
        return ta - tb;
      });
    } else if (sortOrder === 'name') {
      sorted.sort((a, b) => a.studentName.localeCompare(b.studentName));
    } else {
      sorted.sort((a, b) => {
        const ta = toDateSafe(a.createdAt)?.getTime() ?? 0;
        const tb = toDateSafe(b.createdAt)?.getTime() ?? 0;
        return tb - ta;
      });
    }

    return sorted;
  }, [
    enquiries,
    preset,
    searchQuery,
    courseFilter,
    statusFilter,
    districtFilter,
    dateFrom,
    dateTo,
    sortOrder,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredEnquiries.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedRows = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredEnquiries.slice(start, start + PAGE_SIZE);
  }, [filteredEnquiries, safePage]);

  const resetFilters = () => {
    setSearchQuery('');
    setCourseFilter('ALL');
    setStatusFilter('ALL');
    setDistrictFilter('ALL');
    setDateFrom('');
    setDateTo('');
    setSortOrder('newest');
    setPage(1);
  };

  const handleQuickStatusChange = async (enquiry: EnquiryRecord, nextStatus: EnquiryStatus) => {
    if (nextStatus === enquiry.status) return;
    setUpdatingId(enquiry.id);
    try {
      await updateEnquiryRecord(enquiry, { status: nextStatus }, actor);
      onFeedback(`Updated ${enquiry.studentName} to "${nextStatus}".`, 'success');
    } catch {
      onFeedback('Failed to update status. Please verify permissions.', 'error');
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="space-y-5">
      {/* Filter Toolbar */}
      <div className="bg-white border border-neutral-200 rounded-2xl p-4 sm:p-5 shadow-[0_2px_10px_rgba(17,19,24,0.03)] space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search
              className="w-4 h-4 text-[#71717A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search student name, mobile, WhatsApp, or email..."
              className="w-full min-h-[42px] pl-10 pr-4 py-2 text-sm bg-[#F4F5F7] border border-neutral-200 rounded-xl focus:bg-white focus:border-[#111318] focus:outline-none transition-colors"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#52525B] hover:text-[#111318] bg-[#F4F5F7] hover:bg-neutral-200/70 border border-neutral-200 rounded-xl cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Reset
            </button>

            <button
              type="button"
              disabled={filteredEnquiries.length === 0}
              onClick={() => exportEnquiriesToCsv(filteredEnquiries, `jda-${preset}-enquiries`)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#111318] hover:bg-black disabled:opacity-40 rounded-xl cursor-pointer transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-[#FF8A00]" aria-hidden="true" />
              Export CSV ({filteredEnquiries.length})
            </button>
          </div>
        </div>

        {/* Multi-Filter Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-3 border-t border-neutral-100">
          <div>
            <label className="flex items-center gap-1 text-[11px] font-semibold text-[#52525B] mb-1">
              <Filter className="w-3 h-3" /> Course
            </label>
            <select
              value={courseFilter}
              onChange={(e) => {
                setCourseFilter(e.target.value);
                setPage(1);
              }}
              className="w-full min-h-[38px] px-2.5 py-1.5 text-xs bg-white border border-neutral-200 rounded-lg focus:border-[#111318] focus:outline-none"
            >
              <option value="ALL">All Courses</option>
              {allObservedCourses.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {preset === 'all' && (
            <div>
              <label className="block text-[11px] font-semibold text-[#52525B] mb-1">Status</label>
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setPage(1);
                }}
                className="w-full min-h-[38px] px-2.5 py-1.5 text-xs bg-white border border-neutral-200 rounded-lg focus:border-[#111318] focus:outline-none"
              >
                <option value="ALL">All Statuses</option>
                {ENQUIRY_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label className="block text-[11px] font-semibold text-[#52525B] mb-1">District</label>
            <select
              value={districtFilter}
              onChange={(e) => {
                setDistrictFilter(e.target.value);
                setPage(1);
              }}
              className="w-full min-h-[38px] px-2.5 py-1.5 text-xs bg-white border border-neutral-200 rounded-lg focus:border-[#111318] focus:outline-none"
            >
              <option value="ALL">All Districts</option>
              {allObservedDistricts.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#52525B] mb-1">
              Date From / To
            </label>
            <div className="flex items-center gap-1.5">
              <input
                type="date"
                aria-label="Date from"
                value={dateFrom}
                onChange={(e) => {
                  setDateFrom(e.target.value);
                  setPage(1);
                }}
                className="w-1/2 min-h-[38px] px-2 py-1 text-[11px] bg-white border border-neutral-200 rounded-lg"
              />
              <input
                type="date"
                aria-label="Date to"
                value={dateTo}
                onChange={(e) => {
                  setDateTo(e.target.value);
                  setPage(1);
                }}
                className="w-1/2 min-h-[38px] px-2 py-1 text-[11px] bg-white border border-neutral-200 rounded-lg"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#52525B] mb-1">Sort By</label>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as 'newest' | 'oldest' | 'name')}
              className="w-full min-h-[38px] px-2.5 py-1.5 text-xs bg-white border border-neutral-200 rounded-lg focus:border-[#111318] focus:outline-none"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="name">Student Name (A–Z)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Data Table Card */}
      <div className="bg-white border border-neutral-200 rounded-2xl shadow-[0_2px_10px_rgba(17,19,24,0.03)] overflow-hidden">
        {paginatedRows.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-sm font-semibold text-[#111318]">No matching enquiries found</p>
            <p className="text-xs text-[#52525B] mt-1">
              {enquiries.length === 0
                ? 'Incoming student enquiries submitted from the JDA website will appear here in real time.'
                : 'Try clearing or adjusting your search and filter criteria.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#F8F9FA] border-b border-neutral-200 text-[11px] font-semibold uppercase tracking-wider text-[#52525B]">
                  <th className="py-3.5 px-4">Student &amp; Guardian</th>
                  <th className="py-3.5 px-4">Mobile / WhatsApp / Email</th>
                  <th className="py-3.5 px-4">Course &amp; Qualification</th>
                  <th className="py-3.5 px-4">District</th>
                  <th className="py-3.5 px-4">Enquiry Date &amp; Source</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Staff &amp; Notes</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {paginatedRows.map((enq) => {
                  const badge = STATUS_BADGE_STYLES[enq.status];
                  const telHref = formatTelHref(enq.mobileNumber);
                  const waHref = formatWhatsAppUrl(
                    enq.whatsappNumber || enq.mobileNumber,
                    enq.studentName,
                    enq.courseInterested
                  );
                  return (
                    <tr
                      key={enq.id}
                      onClick={() => onSelectEnquiry(enq)}
                      className="hover:bg-orange-50/35 transition-colors cursor-pointer"
                    >
                      <td className="py-3.5 px-4 align-top max-w-[200px]">
                        <p className="font-semibold text-sm text-[#111318]">{enq.studentName}</p>
                        {enq.guardianName && (
                          <p className="text-[11px] text-[#52525B] mt-0.5">
                            C/O: {enq.guardianName}
                          </p>
                        )}
                      </td>

                      <td className="py-3.5 px-4 align-top tabular-nums">
                        <p className="font-medium text-[#111318]">{enq.mobileNumber}</p>
                        {enq.whatsappNumber && enq.whatsappNumber !== enq.mobileNumber && (
                          <p className="text-[11px] text-emerald-700">WA: {enq.whatsappNumber}</p>
                        )}
                        {enq.email && (
                          <p className="text-[11px] text-[#52525B] break-all max-w-[170px]">
                            {enq.email}
                          </p>
                        )}
                      </td>

                      <td className="py-3.5 px-4 align-top max-w-[220px]">
                        <p className="font-medium text-[#111318]">{enq.courseInterested}</p>
                        <p className="text-[11px] text-[#52525B] mt-0.5">
                          {enq.educationalQualification}
                        </p>
                      </td>

                      <td className="py-3.5 px-4 align-top whitespace-nowrap text-[#111318]">
                        {enq.district || '—'}
                      </td>

                      <td className="py-3.5 px-4 align-top whitespace-nowrap">
                        <p className="text-[#111318] tabular-nums">
                          {formatDisplayDate(enq.createdAt, false)}
                        </p>
                        <p className="text-[11px] text-[#71717A] mt-0.5 max-w-[150px] truncate">
                          {enq.source || 'Website Admission Form'}
                        </p>
                      </td>

                      <td
                        className="py-3.5 px-4 align-top"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <select
                          aria-label={`Status for ${enq.studentName}`}
                          disabled={updatingId === enq.id}
                          value={enq.status}
                          onChange={(e) =>
                            handleQuickStatusChange(enq, e.target.value as EnquiryStatus)
                          }
                          className={`px-2.5 py-1.5 text-[11px] font-semibold rounded-lg border cursor-pointer focus:outline-none ${badge.bg} ${badge.text} ${badge.border}`}
                        >
                          {ENQUIRY_STATUSES.map((st) => (
                            <option key={st} value={st} className="bg-white text-[#111318]">
                              {st}
                            </option>
                          ))}
                        </select>
                        {enq.followUpDate && (
                          <p className="text-[10px] text-amber-700 font-medium mt-1 tabular-nums">
                            Follow-up: {enq.followUpDate}
                          </p>
                        )}
                      </td>

                      <td className="py-3.5 px-4 align-top max-w-[200px]">
                        <p className="font-medium text-[#111318]">
                          {enq.assignedStaffName || (
                            <span className="text-[#71717A] font-normal">Unassigned</span>
                          )}
                        </p>
                        {enq.adminNotes && (
                          <p
                            className="text-[11px] text-[#52525B] mt-0.5 truncate"
                            title={enq.adminNotes}
                          >
                            {enq.adminNotes}
                          </p>
                        )}
                      </td>

                      <td
                        className="py-3.5 px-4 align-top text-right whitespace-nowrap"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="inline-flex items-center gap-1.5">
                          {telHref && (
                            <a
                              href={telHref}
                              title="Call student"
                              aria-label={`Call ${enq.studentName}`}
                              className="p-2 rounded-lg bg-[#F4F5F7] hover:bg-[#111318] text-[#111318] hover:text-white transition-colors"
                            >
                              <Phone className="w-3.5 h-3.5" />
                            </a>
                          )}
                          {waHref && (
                            <a
                              href={waHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="Chat on WhatsApp"
                              aria-label={`WhatsApp ${enq.studentName}`}
                              className="p-2 rounded-lg bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white transition-colors"
                            >
                              <MessageCircle className="w-3.5 h-3.5" />
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => onSelectEnquiry(enq)}
                            title="Open details"
                            aria-label={`Open details for ${enq.studentName}`}
                            className="p-2 rounded-lg bg-[#F4F5F7] hover:bg-[#FF8A00] text-[#111318] transition-colors cursor-pointer"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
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

        {/* Pagination Footer */}
        {filteredEnquiries.length > PAGE_SIZE && (
          <div className="px-4 py-3.5 border-t border-neutral-200 bg-[#F8F9FA] flex flex-wrap items-center justify-between gap-3 text-xs text-[#52525B]">
            <p className="tabular-nums">
              Showing{' '}
              <span className="font-semibold text-[#111318]">
                {(safePage - 1) * PAGE_SIZE + 1}–
                {Math.min(safePage * PAGE_SIZE, filteredEnquiries.length)}
              </span>{' '}
              of{' '}
              <span className="font-semibold text-[#111318]">{filteredEnquiries.length}</span>{' '}
              enquiries
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-neutral-200 text-[#111318] disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" /> Prev
              </button>
              <span className="font-semibold text-[#111318] tabular-nums px-1">
                {safePage} / {totalPages}
              </span>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-neutral-200 text-[#111318] disabled:opacity-40 cursor-pointer"
              >
                Next <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
