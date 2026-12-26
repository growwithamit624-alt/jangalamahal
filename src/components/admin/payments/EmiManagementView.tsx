import { useMemo, useState } from 'react';
import { Calendar, Edit2, IndianRupee, Loader2, Search, X } from 'lucide-react';
import { type ActorIdentity } from '../../../lib/adminFirestore';
import { updateEmiInstallmentSchedule } from '../../../lib/paymentsFirestore';
import {
  type EmiInstallmentRecord,
  INSTALLMENT_STATUS_STYLES,
  type InstallmentStatus,
  formatINR,
  formatShortDate,
  resolveInstallmentStatus,
} from '../../../types/payments';

interface EmiManagementViewProps {
  installments: EmiInstallmentRecord[];
  actor: ActorIdentity;
  onRecordEmiPayment: (studentDocId: string, installmentId: string) => void;
  onFeedback: (msg: string, type?: 'success' | 'error') => void;
}

export function EmiManagementView({
  installments,
  actor,
  onRecordEmiPayment,
  onFeedback,
}: EmiManagementViewProps) {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | InstallmentStatus>('ALL');
  const [editing, setEditing] = useState<EmiInstallmentRecord | null>(null);
  const [dueDate, setDueDate] = useState('');
  const [amount, setAmount] = useState('');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);

  const enriched = useMemo(
    () =>
      installments
        .map((inst) => ({ ...inst, liveStatus: resolveInstallmentStatus(inst) }))
        .sort((a, b) => a.dueDate.localeCompare(b.dueDate)),
    [installments]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return enriched.filter((inst) => {
      if (statusFilter !== 'ALL' && inst.liveStatus !== statusFilter) return false;
      if (!q) return true;
      return (
        inst.studentName.toLowerCase().includes(q) ||
        inst.studentId.toLowerCase().includes(q) ||
        inst.mobileNumber.toLowerCase().includes(q) ||
        inst.courseName.toLowerCase().includes(q)
      );
    });
  }, [enriched, query, statusFilter]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      await updateEmiInstallmentSchedule(
        editing,
        { dueDate, amount: Number(amount) || 0, notes },
        actor
      );
      onFeedback(`Updated EMI #${editing.installmentNumber} for ${editing.studentName}.`, 'success');
      setEditing(null);
    } catch (err) {
      onFeedback(err instanceof Error ? err.message : 'Unable to update EMI.', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="bg-white border border-neutral-200 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 shadow-[0_2px_10px_rgba(17,19,24,0.03)]">
        <div className="relative flex-1 min-w-[220px] max-w-sm">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search student, ID, mobile, course..."
            className="w-full min-h-[40px] pl-9 pr-3 py-2 text-sm border border-neutral-300 rounded-xl"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(['ALL', 'OVERDUE', 'DUE', 'PARTIALLY PAID', 'PAID'] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap ${
                statusFilter === st
                  ? 'bg-[#111318] text-white'
                  : 'bg-[#F4F5F7] text-[#52525B] hover:text-[#111318]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Inline Edit Modal */}
      {editing && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
            onClick={() => setEditing(null)}
            aria-hidden="true"
          />
          <form
            onSubmit={handleSave}
            className="relative z-10 w-full max-w-md bg-white rounded-2xl border border-neutral-200 shadow-2xl overflow-hidden"
          >
            <div className="px-5 py-4 bg-[#111318] text-white flex items-center justify-between">
              <h3 className="text-sm font-bold">
                Adjust EMI #{editing.installmentNumber} — {editing.studentName}
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="text-neutral-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold mb-1">Due Date *</label>
                <input
                  type="date"
                  required
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-xl"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">
                  EMI Amount (₹) * (Paid so far: {formatINR(editing.paidAmount)})
                </label>
                <input
                  type="number"
                  required
                  min={editing.paidAmount}
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-xl tabular-nums"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Adjustment Reason / Notes</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-xl"
                  placeholder="Logged in audit trail..."
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="px-3.5 py-2 font-semibold bg-neutral-100 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 px-4 py-2 font-bold bg-[#FF8A00] text-[#08090C] rounded-xl cursor-pointer"
                >
                  {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  Save Schedule
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-[0_2px_10px_rgba(17,19,24,0.03)]">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-sm text-[#52525B]">
            No EMI installments match the current filter.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-[#111318] text-white text-left">
                  <th className="px-4 py-3 font-semibold">Student</th>
                  <th className="px-4 py-3 font-semibold">Course</th>
                  <th className="px-4 py-3 font-semibold">EMI #</th>
                  <th className="px-4 py-3 font-semibold">Due Date</th>
                  <th className="px-4 py-3 font-semibold text-right">Amount</th>
                  <th className="px-4 py-3 font-semibold text-right">Paid</th>
                  <th className="px-4 py-3 font-semibold">Payment Date</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {filtered.map((inst) => {
                  const st = INSTALLMENT_STATUS_STYLES[inst.liveStatus];
                  return (
                    <tr key={inst.id} className="hover:bg-neutral-50">
                      <td className="px-4 py-3">
                        <p className="font-semibold text-[#111318]">{inst.studentName}</p>
                        <p className="text-[11px] text-[#52525B] tabular-nums">{inst.studentId}</p>
                      </td>
                      <td className="px-4 py-3 text-[#52525B]">{inst.courseName}</td>
                      <td className="px-4 py-3 font-bold tabular-nums">#{inst.installmentNumber}</td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-[#FF8A00]" />
                          {formatShortDate(inst.dueDate)}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right font-semibold tabular-nums whitespace-nowrap">
                        {formatINR(inst.amount)}
                      </td>
                      <td className="px-4 py-3 text-right font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                        {formatINR(inst.paidAmount)}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-[#52525B]">
                        {inst.paymentDate ? formatShortDate(inst.paymentDate) : '—'}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${st.bg} ${st.text} ${st.border}`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
                          {inst.liveStatus}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              setEditing(inst);
                              setDueDate(inst.dueDate);
                              setAmount(String(inst.amount));
                              setNotes(inst.notes);
                            }}
                            className="p-1.5 rounded-lg bg-[#F4F5F7] hover:bg-neutral-200 text-[#111318] cursor-pointer"
                            title="Edit due date or amount"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          {inst.liveStatus !== 'PAID' && (
                            <button
                              type="button"
                              onClick={() => onRecordEmiPayment(inst.studentDocId, inst.id)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#FF8A00] hover:bg-[#FFA02E] text-[#08090C] font-bold cursor-pointer"
                            >
                              <IndianRupee className="w-3 h-3" /> Pay
                            </button>
                          )}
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
