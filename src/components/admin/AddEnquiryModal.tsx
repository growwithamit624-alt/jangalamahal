import React, { useState } from 'react';
import { Loader2, Plus, X } from 'lucide-react';
import {
  DISTRICT_OPTIONS,
  ENQUIRY_SOURCES,
  ENQUIRY_STATUSES,
  type EnquiryStatus,
  type StaffMemberRecord,
} from '../../types/admin';
import { type ActorIdentity, createEnquiryRecord } from '../../lib/adminFirestore';

interface AddEnquiryModalProps {
  open: boolean;
  onClose: () => void;
  courseOptions: string[];
  staffList: StaffMemberRecord[];
  actor: ActorIdentity;
  onSuccess: (msg: string) => void;
}

export function AddEnquiryModal({
  open,
  onClose,
  courseOptions,
  staffList,
  actor,
  onSuccess,
}: AddEnquiryModalProps) {
  const [studentName, setStudentName] = useState('');
  const [guardianName, setGuardianName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [email, setEmail] = useState('');
  const [courseInterested, setCourseInterested] = useState(courseOptions[0] || '');
  const [district, setDistrict] = useState('Jhargram');
  const [educationalQualification, setEducationalQualification] = useState('');
  const [source, setSource] = useState('Phone / Walk-in (Admin Entry)');
  const [status, setStatus] = useState<EnquiryStatus>('New Enquiry');
  const [assignedStaffId, setAssignedStaffId] = useState('');
  const [followUpDate, setFollowUpDate] = useState('');
  const [adminNotes, setAdminNotes] = useState('');
  const [message, setMessage] = useState('');

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (studentName.trim().length < 2) {
      setError('Please enter student name (minimum 2 characters).');
      return;
    }
    if (!/^[0-9+\-\s]{10,15}$/.test(mobileNumber.trim())) {
      setError('Please enter a valid 10 to 15 digit mobile number.');
      return;
    }
    if (whatsappNumber.trim() && !/^[0-9+\-\s]{10,15}$/.test(whatsappNumber.trim())) {
      setError('WhatsApp number must be 10 to 15 digits or blank.');
      return;
    }
    if (
      email.trim() &&
      !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email.trim())
    ) {
      setError('Please enter a valid email address or leave blank.');
      return;
    }
    if (educationalQualification.trim().length < 2) {
      setError('Please enter educational qualification.');
      return;
    }

    setSaving(true);
    try {
      const matchedStaff = staffList.find((s) => s.id === assignedStaffId);
      await createEnquiryRecord(
        {
          studentName,
          guardianName,
          mobileNumber,
          whatsappNumber: whatsappNumber.trim() || mobileNumber.trim(),
          email,
          courseInterested: courseInterested || courseOptions[0],
          district,
          educationalQualification,
          message,
          source,
          status,
          assignedStaffId,
          assignedStaffName: matchedStaff ? matchedStaff.name : '',
          adminNotes,
          followUpDate,
        },
        actor
      );
      onSuccess(`Added enquiry for ${studentName.trim()}.`);
      setStudentName('');
      setGuardianName('');
      setMobileNumber('');
      setWhatsappNumber('');
      setEmail('');
      setEducationalQualification('');
      setAdminNotes('');
      setFollowUpDate('');
      setMessage('');
      onClose();
    } catch {
      setError('Failed to save enquiry. Please verify all inputs and permissions.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-neutral-200 max-h-[90vh] flex flex-col overflow-hidden">
        <div className="px-6 py-4 bg-[#111318] text-white flex items-center justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FF8A00]">
              New Record
            </p>
            <h2 className="text-base font-bold">Add Walk-in / Phone Enquiry</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
          {error && (
            <div
              role="alert"
              className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-800"
            >
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#111318] mb-1">
                Student Name *
              </label>
              <input
                type="text"
                required
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Full name"
                className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl focus:border-[#111318] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#111318] mb-1">
                Parent / Guardian Name
              </label>
              <input
                type="text"
                value={guardianName}
                onChange={(e) => setGuardianName(e.target.value)}
                placeholder="Optional"
                className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl focus:border-[#111318] focus:outline-none"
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
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                placeholder="10-digit mobile"
                className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl focus:border-[#111318] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#111318] mb-1">
                WhatsApp Number
              </label>
              <input
                type="tel"
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value)}
                placeholder="Defaults to mobile if blank"
                className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl focus:border-[#111318] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#111318] mb-1">
                Interested Course *
              </label>
              <select
                value={courseInterested}
                onChange={(e) => setCourseInterested(e.target.value)}
                className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl focus:border-[#111318] focus:outline-none"
              >
                {courseOptions.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#111318] mb-1">
                Educational Qualification *
              </label>
              <input
                type="text"
                required
                value={educationalQualification}
                onChange={(e) => setEducationalQualification(e.target.value)}
                placeholder="e.g. HS, BA, Graduate"
                className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl focus:border-[#111318] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#111318] mb-1">
                District
              </label>
              <select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl focus:border-[#111318] focus:outline-none"
              >
                {DISTRICT_OPTIONS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#111318] mb-1">
                Enquiry Source
              </label>
              <select
                value={source}
                onChange={(e) => setSource(e.target.value)}
                className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl focus:border-[#111318] focus:outline-none"
              >
                {ENQUIRY_SOURCES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#111318] mb-1">
                Initial Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as EnquiryStatus)}
                className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl focus:border-[#111318] focus:outline-none"
              >
                {ENQUIRY_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#111318] mb-1">
                Email (Optional)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl focus:border-[#111318] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#111318] mb-1">
                Assign Staff
              </label>
              <select
                value={assignedStaffId}
                onChange={(e) => setAssignedStaffId(e.target.value)}
                className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl focus:border-[#111318] focus:outline-none"
              >
                <option value="">Unassigned</option>
                {staffList
                  .filter((s) => s.active)
                  .map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#111318] mb-1">
                Follow-up Date
              </label>
              <input
                type="date"
                value={followUpDate}
                onChange={(e) => setFollowUpDate(e.target.value)}
                className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl focus:border-[#111318] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#111318] mb-1">
              Student Remarks / Internal Notes
            </label>
            <textarea
              rows={2}
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
              placeholder="Walk-in discussion summary or batch preference..."
              className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-xl focus:border-[#111318] focus:outline-none"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-3 border-t border-neutral-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-[#52525B] bg-neutral-100 hover:bg-neutral-200 rounded-xl cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-[#08090C] bg-[#FF8A00] hover:bg-[#FFA02E] disabled:opacity-60 rounded-xl cursor-pointer"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
              Save Enquiry
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
