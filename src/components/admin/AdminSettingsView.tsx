import { ExternalLink, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BOOTSTRAP_ADMIN_EMAIL } from '../../types/admin';

interface AdminSettingsViewProps {
  adminEmail: string;
  adminUid: string;
  isBootstrapOwner: boolean;
  onLogout: () => void;
}

export function AdminSettingsView({
  adminEmail,
  adminUid,
  isBootstrapOwner,
  onLogout,
}: AdminSettingsViewProps) {
  return (
    <div className="max-w-3xl space-y-6">
      <div className="bg-white border border-neutral-200 rounded-2xl p-6 shadow-[0_2px_10px_rgba(17,19,24,0.03)] space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#111318] text-[#FF8A00] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-[#111318]">Administrator Session</h2>
            <p className="text-xs text-[#52525B] mt-0.5">
              Authenticated via Firebase Google Authentication with Cloud Firestore RBAC enforcement.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs">
          <div className="rounded-xl bg-[#F4F5F7] border border-neutral-200 p-3.5">
            <p className="text-[#52525B]">Signed-in Email</p>
            <p className="font-semibold text-[#111318] mt-1 break-all">{adminEmail}</p>
          </div>
          <div className="rounded-xl bg-[#F4F5F7] border border-neutral-200 p-3.5">
            <p className="text-[#52525B]">Access Level</p>
            <p className="font-semibold text-[#111318] mt-1">
              {isBootstrapOwner ? 'Bootstrap Owner (Full Access)' : 'Authorized Administrator'}
            </p>
          </div>
          <div className="sm:col-span-2 rounded-xl bg-[#F4F5F7] border border-neutral-200 p-3.5">
            <p className="text-[#52525B]">Firebase User UID</p>
            <p className="font-mono text-[#111318] mt-1 break-all">{adminUid}</p>
          </div>
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/contact"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF8A00] hover:underline"
            >
              Open Public Admission Form <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111318] hover:underline"
            >
              Open Public Homepage <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="px-4 py-2 text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-xl cursor-pointer"
          >
            Sign Out of Admin Portal
          </button>
        </div>
      </div>

      <div className="bg-white border border-neutral-200 rounded-2xl p-6 shadow-[0_2px_10px_rgba(17,19,24,0.03)] space-y-2">
        <h3 className="text-sm font-bold text-[#111318]">Security &amp; Data Protection</h3>
        <p className="text-xs text-[#52525B] leading-relaxed">
          Public visitors on the JDA website can only submit validated new enquiries (`New Enquiry`)
          and cannot read, list, edit, or delete student enquiries. Only verified administrators (
          {BOOTSTRAP_ADMIN_EMAIL} and active UIDs registered in the Firestore admins roster) can
          manage student records, staff assignments, courses, and audit logs.
        </p>
      </div>
    </div>
  );
}
