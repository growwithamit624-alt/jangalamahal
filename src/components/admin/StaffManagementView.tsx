import React, { useMemo, useState } from 'react';
import {
  Edit2,
  Loader2,
  Plus,
  Shield,
  Trash2,
  UserCheck,
  X,
} from 'lucide-react';
import {
  type AdminUserRecord,
  BOOTSTRAP_ADMIN_EMAIL,
  type EnquiryRecord,
  type StaffMemberRecord,
} from '../../types/admin';
import {
  removeAdminUserRecord,
  removeStaffMemberRecord,
  saveAdminUserRecord,
  saveStaffMemberRecord,
} from '../../lib/adminFirestore';

interface StaffManagementViewProps {
  staffList: StaffMemberRecord[];
  adminsList: AdminUserRecord[];
  enquiries: EnquiryRecord[];
  isBootstrapOwner: boolean;
  onFeedback: (msg: string, type?: 'success' | 'error') => void;
}

export function StaffManagementView({
  staffList,
  adminsList,
  enquiries,
  isBootstrapOwner,
  onFeedback,
}: StaffManagementViewProps) {
  // Staff modal state
  const [staffModalOpen, setStaffModalOpen] = useState(false);
  const [editingStaff, setEditingStaff] = useState<StaffMemberRecord | null>(null);
  const [staffName, setStaffName] = useState('');
  const [staffRole, setStaffRole] = useState('Admission Counsellor');
  const [staffPhone, setStaffPhone] = useState('');
  const [staffEmail, setStaffEmail] = useState('');
  const [staffActive, setStaffActive] = useState(true);
  const [savingStaff, setSavingStaff] = useState(false);

  // Admin access modal state (owner only)
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [adminUid, setAdminUid] = useState('');
  const [adminName, setAdminName] = useState('');
  const [adminEmail, setAdminEmail] = useState('');
  const [adminActive, setAdminActive] = useState(true);
  const [editingAdminUid, setEditingAdminUid] = useState<string | null>(null);
  const [savingAdmin, setSavingAdmin] = useState(false);

  const loadByStaffId = useMemo(() => {
    const map = new Map<string, number>();
    for (const e of enquiries) {
      if (e.assignedStaffId) {
        map.set(e.assignedStaffId, (map.get(e.assignedStaffId) || 0) + 1);
      }
    }
    return map;
  }, [enquiries]);

  const openAddStaff = () => {
    setEditingStaff(null);
    setStaffName('');
    setStaffRole('Admission Counsellor');
    setStaffPhone('');
    setStaffEmail('');
    setStaffActive(true);
    setStaffModalOpen(true);
  };

  const openEditStaff = (member: StaffMemberRecord) => {
    setEditingStaff(member);
    setStaffName(member.name);
    setStaffRole(member.role);
    setStaffPhone(member.phone);
    setStaffEmail(member.email);
    setStaffActive(member.active);
    setStaffModalOpen(true);
  };

  const handleSaveStaff = async (e: React.FormEvent) => {
    e.preventDefault();
    if (staffName.trim().length < 2 || staffRole.trim().length < 2) {
      onFeedback('Staff Name and Role are required.', 'error');
      return;
    }
    setSavingStaff(true);
    try {
      await saveStaffMemberRecord(
        {
          id: editingStaff?.id,
          name: staffName,
          role: staffRole,
          phone: staffPhone,
          email: staffEmail,
          active: staffActive,
        },
        Boolean(editingStaff)
      );
      onFeedback(
        editingStaff
          ? `Updated staff profile for ${staffName.trim()}.`
          : `Added staff member ${staffName.trim()}.`,
        'success'
      );
      setStaffModalOpen(false);
    } catch {
      onFeedback('Could not save staff member.', 'error');
    } finally {
      setSavingStaff(false);
    }
  };

  const handleDeleteStaff = async (member: StaffMemberRecord) => {
    try {
      await removeStaffMemberRecord(member.id);
      onFeedback(`Removed staff member ${member.name}.`, 'success');
    } catch {
      onFeedback('Failed to remove staff member.', 'error');
    }
  };

  const openAddAdmin = () => {
    setEditingAdminUid(null);
    setAdminUid('');
    setAdminName('');
    setAdminEmail('');
    setAdminActive(true);
    setAdminModalOpen(true);
  };

  const openEditAdmin = (adm: AdminUserRecord) => {
    setEditingAdminUid(adm.id);
    setAdminUid(adm.id);
    setAdminName(adm.name);
    setAdminEmail(adm.email);
    setAdminActive(adm.active);
    setAdminModalOpen(true);
  };

  const handleSaveAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminUid.trim() || adminEmail.trim().length < 5) {
      onFeedback('Firebase User UID and verified Google Email are required.', 'error');
      return;
    }
    setSavingAdmin(true);
    try {
      await saveAdminUserRecord(
        {
          uid: adminUid,
          email: adminEmail,
          name: adminName,
          active: adminActive,
        },
        Boolean(editingAdminUid)
      );
      onFeedback(`Saved administrator access for ${adminEmail.trim()}.`, 'success');
      setAdminModalOpen(false);
    } catch {
      onFeedback('Failed to update administrator access.', 'error');
    } finally {
      setSavingAdmin(false);
    }
  };

  const handleDeleteAdmin = async (adm: AdminUserRecord) => {
    try {
      await removeAdminUserRecord(adm.id);
      onFeedback(`Revoked portal access for ${adm.email}.`, 'success');
    } catch {
      onFeedback('Failed to remove administrator.', 'error');
    }
  };

  return (
    <div className="space-y-6">
      {/* Staff / Counsellors Roster */}
      <div className="bg-white border border-neutral-200 rounded-2xl shadow-[0_2px_10px_rgba(17,19,24,0.03)] overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-neutral-200 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-[#111318]">
              Academy Counsellors &amp; Staff Members
            </h2>
            <p className="text-xs text-[#52525B] mt-0.5">
              Add staff members here so enquiries can be assigned to them in the Enquiry Drawer.
            </p>
          </div>
          <button
            type="button"
            onClick={openAddStaff}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#08090C] bg-[#FF8A00] hover:bg-[#FFA02E] rounded-xl cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add Staff Member
          </button>
        </div>

        {staffList.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <UserCheck className="w-8 h-8 text-[#FF8A00] mx-auto" />
            <p className="text-sm font-semibold text-[#111318]">No staff members added yet</p>
            <p className="text-xs text-[#52525B]">
              Add counsellors or trainers so you can assign incoming student enquiries to specific
              team members.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#F8F9FA] border-b border-neutral-200 text-[11px] font-semibold uppercase tracking-wider text-[#52525B]">
                  <th className="py-3 px-4">Staff Name</th>
                  <th className="py-3 px-4">Role</th>
                  <th className="py-3 px-4">Contact</th>
                  <th className="py-3 px-4">Assigned Enquiries</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {staffList.map((member) => (
                  <tr key={member.id} className="hover:bg-neutral-50/70">
                    <td className="py-3.5 px-4 font-semibold text-[#111318]">{member.name}</td>
                    <td className="py-3.5 px-4 text-[#52525B]">{member.role}</td>
                    <td className="py-3.5 px-4 tabular-nums">
                      <p className="text-[#111318]">{member.phone || '—'}</p>
                      {member.email && <p className="text-[11px] text-[#52525B]">{member.email}</p>}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-[#111318] tabular-nums">
                      {loadByStaffId.get(member.id) || 0}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2 py-0.5 text-[10px] font-semibold rounded-md border ${
                          member.active
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : 'bg-neutral-100 text-neutral-600 border-neutral-300'
                        }`}
                      >
                        {member.active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => openEditStaff(member)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[#111318] bg-[#F4F5F7] hover:bg-neutral-200 rounded-lg mr-1.5 cursor-pointer"
                      >
                        <Edit2 className="w-3 h-3" /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteStaff(member)}
                        aria-label={`Remove ${member.name}`}
                        className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Authorized Portal Administrators Section */}
      <div className="bg-white border border-neutral-200 rounded-2xl shadow-[0_2px_10px_rgba(17,19,24,0.03)] overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-neutral-200 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#111318] text-[#FF8A00] flex items-center justify-center shrink-0">
              <Shield className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#111318]">
                Authorized Dashboard Administrators
              </h2>
              <p className="text-xs text-[#52525B] mt-0.5">
                Primary owner ({BOOTSTRAP_ADMIN_EMAIL}) is always authorized. Additional verified
                Google accounts can be granted access by Firebase UID.
              </p>
            </div>
          </div>
          {isBootstrapOwner && (
            <button
              type="button"
              onClick={openAddAdmin}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#111318] hover:bg-black rounded-xl cursor-pointer"
            >
              <Plus className="w-4 h-4 text-[#FF8A00]" />
              Authorize Admin UID
            </button>
          )}
        </div>

        <div className="p-5 sm:p-6 space-y-3">
          <div className="rounded-xl bg-[#F4F5F7] border border-neutral-200 p-3.5 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-[#111318]">{BOOTSTRAP_ADMIN_EMAIL}</p>
              <p className="text-[11px] text-[#52525B]">Bootstrap Owner • Permanent Access</p>
            </div>
            <span className="px-2.5 py-0.5 text-[10px] font-semibold bg-[#111318] text-[#FF8A00] rounded-md">
              Owner
            </span>
          </div>

          {!isBootstrapOwner ? (
            <p className="text-xs text-[#52525B]">
              Only the primary administrator ({BOOTSTRAP_ADMIN_EMAIL}) can list or modify secondary
              admin access.
            </p>
          ) : adminsList.length === 0 ? (
            <p className="text-xs text-[#52525B]">
              No secondary administrators added yet.
            </p>
          ) : (
            <div className="space-y-2">
              {adminsList.map((adm) => (
                <div
                  key={adm.id}
                  className="rounded-xl border border-neutral-200 p-3.5 flex flex-wrap items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-xs font-bold text-[#111318]">
                      {adm.name || adm.email}{' '}
                      <span className="font-normal text-[#52525B]">({adm.email})</span>
                    </p>
                    <p className="text-[11px] text-[#71717A] font-mono mt-0.5">UID: {adm.id}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-0.5 text-[10px] font-semibold rounded-md border ${
                        adm.active
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-neutral-100 text-neutral-600 border-neutral-300'
                      }`}
                    >
                      {adm.active ? 'Active' : 'Suspended'}
                    </span>
                    <button
                      type="button"
                      onClick={() => openEditAdmin(adm)}
                      className="px-2.5 py-1 text-xs font-medium bg-[#F4F5F7] rounded-lg cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteAdmin(adm)}
                      className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Staff Modal */}
      {staffModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
            onClick={() => setStaffModalOpen(false)}
          />
          <div className="relative z-10 w-full max-w-md bg-white rounded-2xl shadow-2xl border border-neutral-200 overflow-hidden">
            <div className="px-6 py-4 bg-[#111318] text-white flex items-center justify-between">
              <h3 className="text-base font-bold">
                {editingStaff ? 'Edit Staff Member' : 'Add Staff Member'}
              </h3>
              <button
                type="button"
                onClick={() => setStaffModalOpen(false)}
                className="p-1 text-neutral-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveStaff} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#111318] mb-1">Name *</label>
                <input
                  type="text"
                  required
                  value={staffName}
                  onChange={(e) => setStaffName(e.target.value)}
                  className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#111318] mb-1">Role *</label>
                <input
                  type="text"
                  required
                  value={staffRole}
                  onChange={(e) => setStaffRole(e.target.value)}
                  placeholder="e.g. Admission Counsellor, Senior Trainer"
                  className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#111318] mb-1">Phone</label>
                  <input
                    type="tel"
                    maxLength={15}
                    value={staffPhone}
                    onChange={(e) => setStaffPhone(e.target.value)}
                    className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#111318] mb-1">Email</label>
                  <input
                    type="email"
                    maxLength={150}
                    value={staffEmail}
                    onChange={(e) => setStaffEmail(e.target.value)}
                    className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl"
                  />
                </div>
              </div>
              <label className="inline-flex items-center gap-2 text-xs font-medium text-[#111318] cursor-pointer">
                <input
                  type="checkbox"
                  checked={staffActive}
                  onChange={(e) => setStaffActive(e.target.checked)}
                  className="rounded border-neutral-300 text-[#FF8A00]"
                />
                Active (available for enquiry assignment)
              </label>
              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setStaffModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold bg-neutral-100 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingStaff}
                  className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-semibold text-[#08090C] bg-[#FF8A00] hover:bg-[#FFA02E] rounded-xl cursor-pointer"
                >
                  {savingStaff && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  Save Staff
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Admin Access Modal */}
      {adminModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
            onClick={() => setAdminModalOpen(false)}
          />
          <div className="relative z-10 w-full max-w-md bg-white rounded-2xl shadow-2xl border border-neutral-200 overflow-hidden">
            <div className="px-6 py-4 bg-[#111318] text-white flex items-center justify-between">
              <h3 className="text-base font-bold">
                {editingAdminUid ? 'Update Admin Access' : 'Authorize Secondary Admin'}
              </h3>
              <button
                type="button"
                onClick={() => setAdminModalOpen(false)}
                className="p-1 text-neutral-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveAdmin} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#111318] mb-1">
                  Firebase Auth User UID *
                </label>
                <input
                  type="text"
                  required
                  disabled={Boolean(editingAdminUid)}
                  value={adminUid}
                  onChange={(e) => setAdminUid(e.target.value)}
                  placeholder="Paste Firebase Auth UID"
                  className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl disabled:bg-neutral-100"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#111318] mb-1">
                  Verified Google Email *
                </label>
                <input
                  type="email"
                  required
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#111318] mb-1">Name</label>
                <input
                  type="text"
                  value={adminName}
                  onChange={(e) => setAdminName(e.target.value)}
                  className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl"
                />
              </div>
              <label className="inline-flex items-center gap-2 text-xs font-medium text-[#111318] cursor-pointer">
                <input
                  type="checkbox"
                  checked={adminActive}
                  onChange={(e) => setAdminActive(e.target.checked)}
                  className="rounded border-neutral-300 text-[#FF8A00]"
                />
                Active Dashboard Access
              </label>
              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setAdminModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold bg-neutral-100 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingAdmin}
                  className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-semibold text-white bg-[#111318] hover:bg-black rounded-xl cursor-pointer"
                >
                  {savingAdmin && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  Save Access
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
