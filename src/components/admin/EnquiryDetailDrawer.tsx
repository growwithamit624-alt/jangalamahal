import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Calendar,
  Check,
  Clock,
  Edit3,
  History,
  IndianRupee,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Printer,
  Save,
  Trash2,
  UserCheck,
  UserPlus,
  X,
} from 'lucide-react';
import {
  type ActivityLogRecord,
  DISTRICT_OPTIONS,
  ENQUIRY_SOURCES,
  ENQUIRY_STATUSES,
  type EnquiryRecord,
  type EnquiryStatus,
  STATUS_BADGE_STYLES,
  type StaffMemberRecord,
  formatDisplayDate,
  formatTelHref,
  formatWhatsAppUrl,
} from '../../types/admin';
import {
  type ActorIdentity,
  deleteEnquiryRecord,
  updateEnquiryRecord,
} from '../../lib/adminFirestore';

import {
  type EmiInstallmentRecord,
  INSTALLMENT_STATUS_STYLES,
  PAYMENT_STATUS_STYLES,
  type PaymentTransactionRecord,
  type StudentEnrollmentRecord,
  formatINR,
  formatShortDate,
  resolveInstallmentStatus,
} from '../../types/payments';

interface EnquiryDetailDrawerProps {
  enquiry: EnquiryRecord | null;
  staffList: StaffMemberRecord[];
  courseOptions: string[];
  activityLogs: ActivityLogRecord[];
  enrollments?: StudentEnrollmentRecord[];
  installments?: EmiInstallmentRecord[];
  payments?: PaymentTransactionRecord[];
  actor: ActorIdentity;
  onClose: () => void;
  onFeedback: (msg: string, type?: 'success' | 'error') => void;
  onOpenEnrollmentFromEnquiry?: (enquiry: EnquiryRecord) => void;
  onRecordPaymentForStudent?: (studentDocId: string, installmentId?: string) => void;
  onViewReceipt?: (payment: PaymentTransactionRecord) => void;
}

type DrawerTab = 'manage' | 'edit' | 'history' | 'payment';

export function EnquiryDetailDrawer({
  enquiry,
  staffList,
  courseOptions,
  activityLogs,
  enrollments = [],
  installments = [],
  payments = [],
  actor,
  onClose,
  onFeedback,
  onOpenEnrollmentFromEnquiry,
  onRecordPaymentForStudent,
  onViewReceipt,
}: EnquiryDetailDrawerProps) {
  const [activeTab, setActiveTab] = useState<DrawerTab>('manage');
  const [status, setStatus] = useState<EnquiryStatus>('New Enquiry');
  const [assignedStaffId, setAssignedStaffId] = useState('');
  const [followUpDate, setFollowUpDate] = useState('');
  const [adminNotes, setAdminNotes] = useState('');

  // Editable student profile state
  const [studentName, setStudentName] = useState('');
  const [guardianName, setGuardianName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [email, setEmail] = useState('');
  const [courseInterested, setCourseInterested] = useState('');
  const [district, setDistrict] = useState('');
  const [educationalQualification, setEducationalQualification] = useState('');
  const [source, setSource] = useState('');
  const [message, setMessage] = useState('');

  const [saving, setSaving] = useState(false);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (!enquiry) return;
    setActiveTab('manage');
    setStatus(enquiry.status);
    setAssignedStaffId(enquiry.assignedStaffId);
    setFollowUpDate(enquiry.followUpDate);
    setAdminNotes(enquiry.adminNotes);

    setStudentName(enquiry.studentName);
    setGuardianName(enquiry.guardianName);
    setMobileNumber(enquiry.mobileNumber);
    setWhatsappNumber(enquiry.whatsappNumber);
    setEmail(enquiry.email);
    setCourseInterested(enquiry.courseInterested);
    setDistrict(enquiry.district || 'Jhargram');
    setEducationalQualification(enquiry.educationalQualification);
    setSource(enquiry.source || 'Website Admission Form');
    setMessage(enquiry.message);
    setConfirmDeleteOpen(false);
    setFormError(null);
  }, [enquiry]);

  if (!enquiry) return null;

  const badge = STATUS_BADGE_STYLES[enquiry.status];
  const telHref = formatTelHref(enquiry.mobileNumber);
  const whatsappUrl = formatWhatsAppUrl(
    enquiry.whatsappNumber || enquiry.mobileNumber,
    enquiry.studentName,
    enquiry.courseInterested
  );
  const enquiryLogs = activityLogs.filter((l) => l.enquiryId === enquiry.id);
  const normalizedEnquiryMobile = enquiry.mobileNumber.replace(/\D/g, '');
  const linkedEnrollment =
    enrollments.find(
      (enr) =>
        (enr.enquiryId && enr.enquiryId === enquiry.id) ||
        (normalizedEnquiryMobile.length >= 10 &&
          enr.mobileNumber.replace(/\D/g, '') === normalizedEnquiryMobile)
    ) || null;
  const linkedInstallments = linkedEnrollment
    ? installments
        .filter((i) => i.studentDocId === linkedEnrollment.id)
        .sort((a, b) => a.installmentNumber - b.installmentNumber)
    : [];
  const linkedPayments = linkedEnrollment
    ? payments
        .filter((p) => p.studentDocId === linkedEnrollment.id)
        .sort((a, b) => (b.paymentDate || '').localeCompare(a.paymentDate || ''))
    : [];
  const nextDueInstallment = linkedInstallments.find(
    (i) => resolveInstallmentStatus(i) !== 'PAID'
  );

  const handleSaveManagement = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFormError(null);
    try {
      const matchedStaff = staffList.find((s) => s.id === assignedStaffId);
      await updateEnquiryRecord(
        enquiry,
        {
          status,
          assignedStaffId,
          assignedStaffName: matchedStaff ? matchedStaff.name : '',
          followUpDate,
          adminNotes,
        },
        actor
      );
      onFeedback(`Updated enquiry for ${enquiry.studentName}.`, 'success');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to save changes.';
      setFormError(msg);
      onFeedback('Failed to update enquiry. Please check permissions and inputs.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveStudentDetails = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (studentName.trim().length < 2) {
      setFormError('Student name must be at least 2 characters.');
      return;
    }
    if (!/^[0-9+\-\s]{10,15}$/.test(mobileNumber.trim())) {
      setFormError('Please enter a valid 10 to 15 digit mobile number.');
      return;
    }
    if (whatsappNumber.trim() && !/^[0-9+\-\s]{10,15}$/.test(whatsappNumber.trim())) {
      setFormError('WhatsApp number must be 10 to 15 digits or left empty.');
      return;
    }
    if (
      email.trim() &&
      !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email.trim())
    ) {
      setFormError('Please enter a valid email address or leave blank.');
      return;
    }
    if (educationalQualification.trim().length < 2) {
      setFormError('Educational qualification is required.');
      return;
    }

    setSaving(true);
    try {
      await updateEnquiryRecord(
        enquiry,
        {
          studentName,
          guardianName,
          mobileNumber,
          whatsappNumber,
          email,
          courseInterested,
          district,
          educationalQualification,
          source,
          message,
        },
        actor
      );
      onFeedback(`Saved student details for ${studentName.trim()}.`, 'success');
      setActiveTab('manage');
    } catch {
      setFormError('Could not save student details. Please verify all fields.');
      onFeedback('Failed to save student details.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteEnquiryRecord(enquiry, actor);
      onFeedback(`Deleted enquiry for ${enquiry.studentName}.`, 'success');
      onClose();
    } catch {
      setFormError('Failed to delete enquiry. Please verify administrator permissions.');
      setDeleting(false);
    }
  };

  const allCourseChoices = Array.from(
    new Set([...courseOptions, ...(courseInterested ? [courseInterested] : [])])
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-over Panel */}
      <aside
        aria-label={`Enquiry details for ${enquiry.studentName}`}
        className="relative z-10 w-full max-w-xl bg-white h-full shadow-2xl flex flex-col border-l border-neutral-200"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-neutral-200 bg-[#111318] text-white flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[11px] font-semibold rounded-md border ${badge.bg} ${badge.text} ${badge.border}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${badge.dot}`} />
                {enquiry.status}
              </span>
              <span className="text-[11px] text-[#A1A1AA] font-mono">{enquiry.id}</span>
            </div>
            <h2 className="text-lg font-bold text-white truncate">{enquiry.studentName}</h2>
            <p className="text-xs text-[#A1A1AA] mt-0.5 truncate">
              {enquiry.courseInterested} • {formatDisplayDate(enquiry.createdAt)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Instant Call & WhatsApp Bar */}
        <div className="px-6 py-3 bg-[#F4F5F7] border-b border-neutral-200 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            {telHref && (
              <a
                href={telHref}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#111318] hover:bg-black rounded-lg transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#FF8A00]" aria-hidden="true" />
                Call {enquiry.mobileNumber}
              </a>
            )}
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#08090C] bg-[#FF8A00] hover:bg-[#FFA02E] rounded-lg transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                WhatsApp Chat
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={() => setConfirmDeleteOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            Delete
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 border-b border-neutral-200 flex items-center gap-5 bg-white overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab('manage')}
            className={`py-3 text-xs font-semibold border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'manage'
                ? 'border-[#FF8A00] text-[#111318]'
                : 'border-transparent text-[#52525B] hover:text-[#111318]'
            }`}
          >
            Overview &amp; Follow-up
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('payment')}
            className={`py-3 text-xs font-semibold border-b-2 transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              activeTab === 'payment'
                ? 'border-[#FF8A00] text-[#111318]'
                : 'border-transparent text-[#52525B] hover:text-[#111318]'
            }`}
          >
            <IndianRupee className="w-3.5 h-3.5" aria-hidden="true" />
            PAYMENT DETAILS
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('edit')}
            className={`py-3 text-xs font-semibold border-b-2 transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              activeTab === 'edit'
                ? 'border-[#FF8A00] text-[#111318]'
                : 'border-transparent text-[#52525B] hover:text-[#111318]'
            }`}
          >
            <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
            Edit Details
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('history')}
            className={`py-3 text-xs font-semibold border-b-2 transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              activeTab === 'history'
                ? 'border-[#FF8A00] text-[#111318]'
                : 'border-transparent text-[#52525B] hover:text-[#111318]'
            }`}
          >
            <History className="w-3.5 h-3.5" aria-hidden="true" />
            History ({enquiryLogs.length})
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {confirmDeleteOpen && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 p-4 space-y-3">
              <div className="flex items-start gap-2.5 text-rose-800">
                <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold">Confirm Enquiry Deletion</p>
                  <p className="text-xs mt-1 leading-relaxed">
                    Are you sure you want to permanently remove the enquiry for{' '}
                    <strong>{enquiry.studentName}</strong>? This action cannot be undone.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 justify-end">
                <button
                  type="button"
                  onClick={() => setConfirmDeleteOpen(false)}
                  className="px-3.5 py-1.5 text-xs font-medium text-[#52525B] bg-white border border-neutral-300 rounded-lg cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={deleting}
                  onClick={handleDelete}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-rose-600 hover:bg-rose-700 disabled:opacity-60 rounded-lg cursor-pointer"
                >
                  {deleting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  Delete Permanently
                </button>
              </div>
            </div>
          )}

          {formError && (
            <div
              role="alert"
              className="rounded-xl bg-rose-50 border border-rose-200 p-3.5 text-xs text-rose-800"
            >
              {formError}
            </div>
          )}

          {activeTab === 'manage' && (
            <>
              {/* Summary Info Card */}
              <div className="rounded-2xl bg-[#F4F5F7] border border-neutral-200 p-4 space-y-3 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <p className="text-[#52525B]">Parent / Guardian</p>
                    <p className="font-semibold text-[#111318] mt-0.5">
                      {enquiry.guardianName || 'Not provided'}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#52525B]">Qualification</p>
                    <p className="font-semibold text-[#111318] mt-0.5">
                      {enquiry.educationalQualification}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#52525B]">Mobile / WhatsApp</p>
                    <p className="font-semibold text-[#111318] mt-0.5 tabular-nums">
                      {enquiry.mobileNumber}
                      {enquiry.whatsappNumber && enquiry.whatsappNumber !== enquiry.mobileNumber
                        ? ` (WA: ${enquiry.whatsappNumber})`
                        : ''}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#52525B] flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> District / Location
                    </p>
                    <p className="font-semibold text-[#111318] mt-0.5">
                      {enquiry.district || 'Not specified'}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#52525B] flex items-center gap-1">
                      <Mail className="w-3 h-3" /> Email Address
                    </p>
                    <p className="font-semibold text-[#111318] mt-0.5 break-all">
                      {enquiry.email || 'Not provided'}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#52525B]">Enquiry Source</p>
                    <p className="font-semibold text-[#111318] mt-0.5">
                      {enquiry.source || 'Website Admission Form'}
                    </p>
                  </div>
                </div>

                {enquiry.message && (
                  <div className="pt-3 border-t border-neutral-200">
                    <p className="text-[#52525B]">Student Message</p>
                    <p className="text-[#111318] mt-1 leading-relaxed whitespace-pre-wrap">
                      {enquiry.message}
                    </p>
                  </div>
                )}
              </div>

              {/* Management Action Form */}
              <form onSubmit={handleSaveManagement} className="space-y-4">
                <div>
                  <label
                    htmlFor="drawer-status"
                    className="block text-xs font-semibold text-[#111318] mb-1.5"
                  >
                    Current Status
                  </label>
                  <select
                    id="drawer-status"
                    value={status}
                    onChange={(e) => setStatus(e.target.value as EnquiryStatus)}
                    className="w-full min-h-[42px] px-3 py-2 text-sm bg-white border border-neutral-300 rounded-xl focus:border-[#111318] focus:outline-none"
                  >
                    {ENQUIRY_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="drawer-staff"
                      className="flex items-center gap-1.5 text-xs font-semibold text-[#111318] mb-1.5"
                    >
                      <UserCheck className="w-3.5 h-3.5 text-[#FF8A00]" />
                      Assigned Staff Member
                    </label>
                    <select
                      id="drawer-staff"
                      value={assignedStaffId}
                      onChange={(e) => setAssignedStaffId(e.target.value)}
                      className="w-full min-h-[42px] px-3 py-2 text-sm bg-white border border-neutral-300 rounded-xl focus:border-[#111318] focus:outline-none"
                    >
                      <option value="">Unassigned</option>
                      {staffList
                        .filter((s) => s.active || s.id === assignedStaffId)
                        .map((staff) => (
                          <option key={staff.id} value={staff.id}>
                            {staff.name} ({staff.role})
                          </option>
                        ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="drawer-followup"
                      className="flex items-center gap-1.5 text-xs font-semibold text-[#111318] mb-1.5"
                    >
                      <Calendar className="w-3.5 h-3.5 text-[#FF8A00]" />
                      Follow-up Date
                    </label>
                    <input
                      id="drawer-followup"
                      type="date"
                      value={followUpDate}
                      onChange={(e) => setFollowUpDate(e.target.value)}
                      className="w-full min-h-[42px] px-3 py-2 text-sm bg-white border border-neutral-300 rounded-xl focus:border-[#111318] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="drawer-notes"
                    className="block text-xs font-semibold text-[#111318] mb-1.5"
                  >
                    Internal Admin Notes
                  </label>
                  <textarea
                    id="drawer-notes"
                    rows={4}
                    maxLength={2000}
                    value={adminNotes}
                    onChange={(e) => setAdminNotes(e.target.value)}
                    placeholder="Add counselling notes, call summary, preferred batch timing, or follow-up details..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-300 rounded-xl focus:border-[#111318] focus:outline-none resize-y"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#08090C] bg-[#FF8A00] hover:bg-[#FFA02E] disabled:opacity-60 rounded-xl transition-colors cursor-pointer"
                  >
                    {saving ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Check className="w-4 h-4" />
                    )}
                    Save Status &amp; Notes
                  </button>
                </div>
              </form>
            </>
          )}

          {activeTab === 'edit' && (
            <form onSubmit={handleSaveStudentDetails} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#111318] mb-1">
                    Student Name *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={100}
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    className="w-full min-h-[42px] px-3 py-2 text-sm border border-neutral-300 rounded-xl focus:border-[#111318] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#111318] mb-1">
                    Guardian Name
                  </label>
                  <input
                    type="text"
                    maxLength={100}
                    value={guardianName}
                    onChange={(e) => setGuardianName(e.target.value)}
                    className="w-full min-h-[42px] px-3 py-2 text-sm border border-neutral-300 rounded-xl focus:border-[#111318] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#111318] mb-1">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    maxLength={15}
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    className="w-full min-h-[42px] px-3 py-2 text-sm border border-neutral-300 rounded-xl focus:border-[#111318] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#111318] mb-1">
                    WhatsApp Number
                  </label>
                  <input
                    type="tel"
                    maxLength={15}
                    value={whatsappNumber}
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                    className="w-full min-h-[42px] px-3 py-2 text-sm border border-neutral-300 rounded-xl focus:border-[#111318] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#111318] mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    maxLength={150}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full min-h-[42px] px-3 py-2 text-sm border border-neutral-300 rounded-xl focus:border-[#111318] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#111318] mb-1">
                    District / Location
                  </label>
                  <select
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="w-full min-h-[42px] px-3 py-2 text-sm border border-neutral-300 rounded-xl focus:border-[#111318] focus:outline-none"
                  >
                    <option value="">Not specified</option>
                    {DISTRICT_OPTIONS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#111318] mb-1">
                  Interested Course *
                </label>
                <select
                  value={courseInterested}
                  onChange={(e) => setCourseInterested(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 text-sm border border-neutral-300 rounded-xl focus:border-[#111318] focus:outline-none"
                >
                  {allCourseChoices.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#111318] mb-1">
                    Educational Qualification *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={120}
                    value={educationalQualification}
                    onChange={(e) => setEducationalQualification(e.target.value)}
                    className="w-full min-h-[42px] px-3 py-2 text-sm border border-neutral-300 rounded-xl focus:border-[#111318] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#111318] mb-1">
                    Enquiry Source
                  </label>
                  <select
                    value={source}
                    onChange={(e) => setSource(e.target.value)}
                    className="w-full min-h-[42px] px-3 py-2 text-sm border border-neutral-300 rounded-xl focus:border-[#111318] focus:outline-none"
                  >
                    {ENQUIRY_SOURCES.map((src) => (
                      <option key={src} value={src}>
                        {src}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#111318] mb-1">
                  Student Message
                </label>
                <textarea
                  rows={3}
                  maxLength={1000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-xl focus:border-[#111318] focus:outline-none resize-y"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#111318] hover:bg-black disabled:opacity-60 rounded-xl transition-colors cursor-pointer"
                >
                  {saving ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Save className="w-4 h-4 text-[#FF8A00]" />
                  )}
                  Save Student Details
                </button>
              </div>
            </form>
          )}

          {activeTab === 'payment' && (
            <div className="space-y-5">
              {!linkedEnrollment ? (
                <div className="rounded-2xl bg-[#F4F5F7] border border-neutral-200 p-6 text-center space-y-3">
                  <div className="w-11 h-11 rounded-2xl bg-[#111318] text-[#FF8A00] flex items-center justify-center mx-auto">
                    <IndianRupee className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#111318]">
                      No Payment Profile Created Yet
                    </p>
                    <p className="text-xs text-[#52525B] mt-1 max-w-sm mx-auto leading-relaxed">
                      Enroll <strong>{enquiry.studentName}</strong> in a course to generate an
                      automatic Student ID, fee breakdown, EMI schedule, and printable receipts.
                    </p>
                  </div>
                  {onOpenEnrollmentFromEnquiry && (
                    <button
                      type="button"
                      onClick={() => onOpenEnrollmentFromEnquiry(enquiry)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#08090C] bg-[#FF8A00] hover:bg-[#FFA02E] rounded-xl transition-colors cursor-pointer"
                    >
                      <UserPlus className="w-4 h-4" aria-hidden="true" />
                      Create Payment Profile
                    </button>
                  )}
                </div>
              ) : (
                <>
                  {/* Student Enrollment Header */}
                  <div className="rounded-2xl bg-[#111318] text-white p-4 space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FF8A00]">
                          Student ID: {linkedEnrollment.studentId}
                        </p>
                        <p className="text-sm font-bold mt-0.5">{linkedEnrollment.courseName}</p>
                        <p className="text-[11px] text-[#A1A1AA]">
                          Duration: {linkedEnrollment.courseDuration || 'Not set'} · Enrolled{' '}
                          {formatShortDate(linkedEnrollment.enrollmentDate)}
                        </p>
                      </div>
                      {onRecordPaymentForStudent && linkedEnrollment.remainingDue > 0 && (
                        <button
                          type="button"
                          onClick={() =>
                            onRecordPaymentForStudent(linkedEnrollment.id, nextDueInstallment?.id)
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#08090C] bg-[#FF8A00] hover:bg-[#FFA02E] rounded-lg transition-colors cursor-pointer"
                        >
                          <IndianRupee className="w-3.5 h-3.5" aria-hidden="true" />
                          Record Payment
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10">
                      <div className="rounded-xl bg-white/[0.06] p-2.5">
                        <p className="text-[10px] text-[#A1A1AA]">Total Fee</p>
                        <p className="text-sm font-bold text-white tabular-nums mt-0.5">
                          {formatINR(linkedEnrollment.totalCourseFee)}
                        </p>
                      </div>
                      <div className="rounded-xl bg-emerald-500/15 p-2.5">
                        <p className="text-[10px] text-emerald-200">Paid</p>
                        <p className="text-sm font-bold text-emerald-300 tabular-nums mt-0.5">
                          {formatINR(linkedEnrollment.totalPaid)}
                        </p>
                      </div>
                      <div className="rounded-xl bg-rose-500/15 p-2.5">
                        <p className="text-[10px] text-rose-200">Remaining Due</p>
                        <p className="text-sm font-bold text-rose-300 tabular-nums mt-0.5">
                          {formatINR(linkedEnrollment.remainingDue)}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#B4B6BE]">
                      <span>
                        EMI Plan: {linkedEnrollment.emiCount} ×{' '}
                        {formatINR(linkedEnrollment.monthlyEmiAmount)}
                      </span>
                      <span>
                        Next Due:{' '}
                        <strong className="text-white">
                          {nextDueInstallment
                            ? formatShortDate(nextDueInstallment.dueDate)
                            : 'All Paid'}
                        </strong>
                      </span>
                    </div>
                  </div>

                  {/* EMI Schedule */}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#111318]">
                        EMI Schedule ({linkedInstallments.length})
                      </h3>
                    </div>
                    {linkedInstallments.length === 0 ? (
                      <p className="text-xs text-[#52525B] bg-[#F4F5F7] rounded-xl p-3">
                        No EMI installments configured for this student.
                      </p>
                    ) : (
                      <div className="border border-neutral-200 rounded-xl overflow-hidden">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-[#F4F5F7] text-[#52525B]">
                            <tr>
                              <th className="px-3 py-2 font-semibold">#</th>
                              <th className="px-3 py-2 font-semibold">Due Date</th>
                              <th className="px-3 py-2 font-semibold">Amount</th>
                              <th className="px-3 py-2 font-semibold">Status</th>
                              <th className="px-3 py-2 font-semibold text-right">Action</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-neutral-200">
                            {linkedInstallments.map((inst) => {
                              const liveStatus = resolveInstallmentStatus(inst);
                              const st = INSTALLMENT_STATUS_STYLES[liveStatus];
                              return (
                                <tr key={inst.id} className="bg-white">
                                  <td className="px-3 py-2 font-semibold text-[#111318] tabular-nums">
                                    EMI {inst.installmentNumber}
                                  </td>
                                  <td className="px-3 py-2 text-[#52525B] tabular-nums">
                                    {formatShortDate(inst.dueDate)}
                                  </td>
                                  <td className="px-3 py-2 font-semibold text-[#111318] tabular-nums">
                                    {formatINR(inst.amount)}
                                    {inst.paidAmount > 0 && inst.paidAmount < inst.amount && (
                                      <span className="block text-[10px] text-amber-700 font-medium">
                                        Paid {formatINR(inst.paidAmount)}
                                      </span>
                                    )}
                                  </td>
                                  <td className="px-3 py-2">
                                    <span
                                      className={`inline-flex items-center px-2 py-0.5 text-[10px] font-bold rounded-md border ${st.bg} ${st.text} ${st.border}`}
                                    >
                                      {liveStatus}
                                    </span>
                                  </td>
                                  <td className="px-3 py-2 text-right">
                                    {liveStatus !== 'PAID' && onRecordPaymentForStudent ? (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          onRecordPaymentForStudent(linkedEnrollment.id, inst.id)
                                        }
                                        className="text-[11px] font-semibold text-[#C96B00] hover:text-[#111318] cursor-pointer"
                                      >
                                        Pay
                                      </button>
                                    ) : (
                                      <span className="text-[11px] text-[#71717A]">
                                        {inst.paymentDate
                                          ? formatShortDate(inst.paymentDate)
                                          : '—'}
                                      </span>
                                    )}
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>

                  {/* Payment History */}
                  <div className="space-y-2.5">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#111318]">
                      Payment History ({linkedPayments.length})
                    </h3>
                    {linkedPayments.length === 0 ? (
                      <p className="text-xs text-[#52525B] bg-[#F4F5F7] rounded-xl p-3">
                        No payment transactions recorded yet.
                      </p>
                    ) : (
                      <div className="space-y-2">
                        {linkedPayments.map((pay) => {
                          const pst = PAYMENT_STATUS_STYLES[pay.paymentStatus];
                          return (
                            <div
                              key={pay.id}
                              className="rounded-xl border border-neutral-200 bg-[#F9FAFB] p-3 flex items-center justify-between gap-3"
                            >
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <span className="text-xs font-bold text-[#111318] font-mono">
                                    {pay.receiptNumber}
                                  </span>
                                  <span
                                    className={`inline-flex px-1.5 py-0.5 text-[10px] font-bold rounded border ${pst.bg} ${pst.text} ${pst.border}`}
                                  >
                                    {pay.paymentStatus}
                                  </span>
                                </div>
                                <p className="text-[11px] text-[#52525B] mt-0.5">
                                  {pay.paymentType}
                                  {pay.installmentNumber > 0
                                    ? ` #${pay.installmentNumber}`
                                    : ''}{' '}
                                  · {pay.paymentMethod} · {formatShortDate(pay.paymentDate)}
                                </p>
                              </div>
                              <div className="flex items-center gap-2.5 shrink-0">
                                <span className="text-sm font-bold text-[#111318] tabular-nums">
                                  {formatINR(pay.amount)}
                                </span>
                                {onViewReceipt && (
                                  <button
                                    type="button"
                                    onClick={() => onViewReceipt(pay)}
                                    title="View / Print Receipt"
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-semibold text-[#111318] bg-white hover:bg-neutral-100 border border-neutral-300 rounded-lg cursor-pointer"
                                  >
                                    <Printer className="w-3 h-3 text-[#FF8A00]" />
                                    Receipt
                                  </button>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          )}

          {activeTab === 'history' && (
            <div className="space-y-3">
              {enquiryLogs.length === 0 ? (
                <div className="rounded-2xl bg-[#F4F5F7] border border-neutral-200 p-6 text-center">
                  <Clock className="w-6 h-6 text-[#52525B] mx-auto mb-2" />
                  <p className="text-sm font-medium text-[#111318]">No activity logs yet</p>
                  <p className="text-xs text-[#52525B] mt-1">
                    Status updates, staff assignments, and notes saved in this portal are
                    automatically recorded here.
                  </p>
                </div>
              ) : (
                enquiryLogs.map((log) => (
                  <div
                    key={log.id}
                    className="rounded-xl border border-neutral-200 bg-[#F9FAFB] p-4 space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#111318]">{log.action}</span>
                      <span className="text-[11px] text-[#52525B] tabular-nums">
                        {formatDisplayDate(log.createdAt)}
                      </span>
                    </div>
                    <p className="text-xs text-[#52525B] leading-relaxed">{log.details}</p>
                    <p className="text-[11px] text-[#71717A] pt-1">By: {log.actorEmail}</p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
