import { useMemo, useState } from 'react';
import {
  Calendar,
  Edit2,
  History,
  IndianRupee,
  Loader2,
  Phone,
  Printer,
  RotateCcw,
  Save,
  X,
} from 'lucide-react';
import { type ActorIdentity } from '../../../lib/adminFirestore';
import {
  reversePaymentRecord,
  updateEmiInstallmentSchedule,
  updateStudentEnrollmentProfile,
} from '../../../lib/paymentsFirestore';
import {
  type EmiInstallmentRecord,
  type EnrollmentStatus,
  INSTALLMENT_STATUS_STYLES,
  type PaymentAuditLogRecord,
  PAYMENT_STATUS_STYLES,
  type PaymentTransactionRecord,
  type StudentEnrollmentRecord,
  formatINR,
  formatShortDate,
  resolveInstallmentStatus,
} from '../../../types/payments';
import { formatDisplayDate, formatTelHref } from '../../../types/admin';

interface StudentPaymentProfileDrawerProps {
  student: StudentEnrollmentRecord | null;
  installments: EmiInstallmentRecord[];
  payments: PaymentTransactionRecord[];
  auditLogs: PaymentAuditLogRecord[];
  actor: ActorIdentity;
  onClose: () => void;
  onRecordPayment: (studentDocId: string, installmentId?: string) => void;
  onViewReceipt: (payment: PaymentTransactionRecord) => void;
  onFeedback: (msg: string, type?: 'success' | 'error') => void;
}

export function StudentPaymentProfileDrawer({
  student,
  installments,
  payments,
  auditLogs,
  actor,
  onClose,
  onRecordPayment,
  onViewReceipt,
  onFeedback,
}: StudentPaymentProfileDrawerProps) {
  const [tab, setTab] = useState<'emi' | 'history' | 'edit' | 'audit'>('emi');
  const [editingInst, setEditingInst] = useState<EmiInstallmentRecord | null>(null);
  const [instDueDate, setInstDueDate] = useState('');
  const [instAmount, setInstAmount] = useState('');
  const [instNotes, setInstNotes] = useState('');

  const [reversingPay, setReversingPay] = useState<PaymentTransactionRecord | null>(null);
  const [reversalReason, setReversalReason] = useState('');
  const [busy, setBusy] = useState(false);

  const [editName, setEditName] = useState('');
  const [editMobile, setEditMobile] = useState('');
  const [editWhatsapp, setEditWhatsapp] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editCourse, setEditCourse] = useState('');
  const [editDuration, setEditDuration] = useState('');
  const [editFee, setEditFee] = useState('');
  const [editStatus, setEditStatus] = useState<EnrollmentStatus>('active');
  const [editNotes, setEditNotes] = useState('');

  const studentInstallments = useMemo(() => {
    if (!student) return [];
    return installments
      .filter((i) => i.studentDocId === student.id)
      .sort((a, b) => a.installmentNumber - b.installmentNumber);
  }, [installments, student]);

  const studentPayments = useMemo(() => {
    if (!student) return [];
    return payments.filter((p) => p.studentDocId === student.id);
  }, [payments, student]);

  const studentLogs = useMemo(() => {
    if (!student) return [];
    return auditLogs.filter((l) => l.studentDocId === student.id);
  }, [auditLogs, student]);

  if (!student) return null;

  const nextDueInst = studentInstallments.find((i) => resolveInstallmentStatus(i) !== 'PAID');
  const telHref = formatTelHref(student.mobileNumber);

  const openEditProfileTab = () => {
    setEditName(student.studentName);
    setEditMobile(student.mobileNumber);
    setEditWhatsapp(student.whatsappNumber);
    setEditEmail(student.email);
    setEditCourse(student.courseName);
    setEditDuration(student.courseDuration);
    setEditFee(String(student.totalCourseFee));
    setEditStatus(student.status);
    setEditNotes(student.notes);
    setTab('edit');
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await updateStudentEnrollmentProfile(
        student,
        {
          studentName: editName,
          mobileNumber: editMobile,
          whatsappNumber: editWhatsapp,
          email: editEmail,
          courseName: editCourse,
          courseDuration: editDuration,
          totalCourseFee: Number(editFee) || 0,
          status: editStatus,
          notes: editNotes,
        },
        actor
      );
      onFeedback('Updated student payment profile.', 'success');
      setTab('emi');
    } catch (err) {
      onFeedback(err instanceof Error ? err.message : 'Failed to update profile.', 'error');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveInstallment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingInst) return;
    setBusy(true);
    try {
      await updateEmiInstallmentSchedule(
        editingInst,
        { dueDate: instDueDate, amount: Number(instAmount) || 0, notes: instNotes },
        actor
      );
      onFeedback(`Updated EMI #${editingInst.installmentNumber} schedule.`, 'success');
      setEditingInst(null);
    } catch (err) {
      onFeedback(err instanceof Error ? err.message : 'Failed to update installment.', 'error');
    } finally {
      setBusy(false);
    }
  };

  const handleReversePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reversingPay) return;
    setBusy(true);
    try {
      const targetInst = studentInstallments.find((i) => i.id === reversingPay.installmentDocId);
      await reversePaymentRecord(reversingPay, student, targetInst, reversalReason, actor);
      onFeedback(`Reversed receipt ${reversingPay.receiptNumber}.`, 'success');
      setReversingPay(null);
      setReversalReason('');
    } catch (err) {
      onFeedback(err instanceof Error ? err.message : 'Failed to reverse payment.', 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className="relative z-10 w-full max-w-2xl bg-white h-full shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-[#111318] text-white px-5 py-4 flex items-start justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#FF8A00]">
              {student.studentId} · {student.status.toUpperCase()}
            </p>
            <h2 className="text-lg font-bold truncate mt-0.5">{student.studentName}</h2>
            <p className="text-xs text-neutral-300 truncate">
              {student.courseName} ({student.courseDuration})
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {telHref && (
              <a
                href={telHref}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white"
                title="Call student"
              >
                <Phone className="w-4 h-4" />
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-neutral-400 hover:text-white cursor-pointer"
              aria-label="Close student payment drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Summary Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-4 bg-[#F4F5F7] border-b border-neutral-200 text-xs shrink-0">
          <div className="bg-white rounded-xl p-3 border border-neutral-200">
            <p className="text-[#52525B] text-[10px] uppercase font-semibold">Course Fee</p>
            <p className="text-sm font-black text-[#111318] mt-0.5 tabular-nums">
              {formatINR(student.totalCourseFee)}
            </p>
          </div>
          <div className="bg-emerald-50 rounded-xl p-3 border border-emerald-200">
            <p className="text-emerald-700 text-[10px] uppercase font-semibold">Total Paid</p>
            <p className="text-sm font-black text-emerald-700 mt-0.5 tabular-nums">
              {formatINR(student.totalPaid)}
            </p>
          </div>
          <div className="bg-orange-50 rounded-xl p-3 border border-orange-200">
            <p className="text-orange-700 text-[10px] uppercase font-semibold">Remaining</p>
            <p className="text-sm font-black text-orange-700 mt-0.5 tabular-nums">
              {formatINR(student.remainingDue)}
            </p>
          </div>
          <div className="bg-white rounded-xl p-3 border border-neutral-200">
            <p className="text-[#52525B] text-[10px] uppercase font-semibold">Next Due</p>
            <p className="text-xs font-bold text-[#111318] mt-1">
              {nextDueInst ? formatShortDate(nextDueInst.dueDate) : 'All Clear'}
            </p>
          </div>
        </div>

        {/* Action & Tabs Bar */}
        <div className="px-4 py-2.5 border-b border-neutral-200 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['emi', `EMI Plan (${studentInstallments.length})`],
                ['history', `History (${studentPayments.length})`],
                ['audit', 'Audit Log'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  tab === id ? 'bg-[#111318] text-white' : 'bg-neutral-100 text-[#52525B]'
                }`}
              >
                {label}
              </button>
            ))}
            <button
              type="button"
              onClick={openEditProfileTab}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                tab === 'edit' ? 'bg-[#111318] text-white' : 'bg-neutral-100 text-[#52525B]'
              }`}
            >
              Edit Profile
            </button>
          </div>

          <button
            type="button"
            onClick={() => onRecordPayment(student.id, nextDueInst?.id)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FF8A00] hover:bg-[#FFA02E] text-[#08090C] text-xs font-bold cursor-pointer"
          >
            <IndianRupee className="w-3.5 h-3.5" />
            Record Payment
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {tab === 'emi' && (
            <>
              <div className="text-xs text-[#52525B] bg-[#F8F9FA] rounded-xl p-3 border border-neutral-200 flex flex-wrap justify-between gap-2">
                <span>
                  Registration: <strong className="text-[#111318]">{formatINR(student.registrationFee)}</strong>
                </span>
                <span>
                  Monthly EMI: <strong className="text-[#111318]">{formatINR(student.monthlyEmiAmount)}</strong> × {student.emiCount}
                </span>
                <span>
                  Due Day: <strong className="text-[#111318]">{student.monthlyDueDay}</strong>
                </span>
              </div>

              {editingInst && (
                <form
                  onSubmit={handleSaveInstallment}
                  className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-3"
                >
                  <p className="text-xs font-bold text-[#111318]">
                    Edit EMI #{editingInst.installmentNumber} Schedule
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold mb-1">Due Date</label>
                      <input
                        type="date"
                        required
                        value={instDueDate}
                        onChange={(e) => setInstDueDate(e.target.value)}
                        className="w-full px-3 py-1.5 text-xs border border-neutral-300 rounded-lg bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold mb-1">Amount (₹)</label>
                      <input
                        type="number"
                        required
                        min={editingInst.paidAmount}
                        value={instAmount}
                        onChange={(e) => setInstAmount(e.target.value)}
                        className="w-full px-3 py-1.5 text-xs border border-neutral-300 rounded-lg bg-white tabular-nums"
                      />
                    </div>
                  </div>
                  <input
                    type="text"
                    placeholder="Reason / note for schedule adjustment"
                    value={instNotes}
                    onChange={(e) => setInstNotes(e.target.value)}
                    className="w-full px-3 py-1.5 text-xs border border-neutral-300 rounded-lg bg-white"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingInst(null)}
                      className="px-3 py-1.5 text-xs font-semibold bg-white border border-neutral-300 rounded-lg cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={busy}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold bg-[#111318] text-white rounded-lg cursor-pointer"
                    >
                      {busy && <Loader2 className="w-3 h-3 animate-spin" />} Save
                    </button>
                  </div>
                </form>
              )}

              {studentInstallments.length === 0 ? (
                <p className="text-sm text-[#52525B] text-center py-8">
                  No EMI installments configured (full/one-time fee plan).
                </p>
              ) : (
                <div className="space-y-2.5">
                  {studentInstallments.map((inst) => {
                    const liveStatus = resolveInstallmentStatus(inst);
                    const st = INSTALLMENT_STATUS_STYLES[liveStatus];
                    return (
                      <div
                        key={inst.id}
                        className="border border-neutral-200 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3 bg-white"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-black text-[#111318]">
                              EMI #{inst.installmentNumber}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${st.bg} ${st.text} ${st.border}`}
                            >
                              <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
                              {liveStatus}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#52525B] mt-1 inline-flex items-center gap-1">
                            <Calendar className="w-3 h-3" /> Due {formatShortDate(inst.dueDate)}
                            {inst.paymentDate && ` · Paid ${formatShortDate(inst.paymentDate)}`}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <div className="text-right mr-1">
                            <p className="text-sm font-bold text-[#111318] tabular-nums">
                              {formatINR(inst.amount)}
                            </p>
                            {inst.paidAmount > 0 && inst.paidAmount < inst.amount && (
                              <p className="text-[10px] text-emerald-700 font-semibold">
                                Paid {formatINR(inst.paidAmount)}
                              </p>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingInst(inst);
                              setInstDueDate(inst.dueDate);
                              setInstAmount(String(inst.amount));
                              setInstNotes(inst.notes);
                            }}
                            className="p-1.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-[#111318] cursor-pointer"
                            title="Edit due date or amount"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          {liveStatus !== 'PAID' && (
                            <button
                              type="button"
                              onClick={() => onRecordPayment(student.id, inst.id)}
                              className="px-2.5 py-1.5 rounded-lg bg-[#FF8A00] hover:bg-[#FFA02E] text-[#08090C] text-[11px] font-bold cursor-pointer"
                            >
                              Pay
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}

          {tab === 'history' && (
            <>
              {reversingPay && (
                <form
                  onSubmit={handleReversePayment}
                  className="bg-rose-50 border border-rose-200 rounded-xl p-4 space-y-2.5"
                >
                  <p className="text-xs font-bold text-rose-800">
                    Reverse / Void Receipt {reversingPay.receiptNumber} (
                    {formatINR(reversingPay.amount)})
                  </p>
                  <input
                    type="text"
                    required
                    minLength={3}
                    placeholder="Enter mandatory reason for reversal..."
                    value={reversalReason}
                    onChange={(e) => setReversalReason(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-rose-300 rounded-lg bg-white"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setReversingPay(null)}
                      className="px-3 py-1.5 text-xs font-semibold bg-white border border-neutral-300 rounded-lg cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={busy}
                      className="px-3 py-1.5 text-xs font-bold bg-rose-600 text-white rounded-lg cursor-pointer"
                    >
                      Confirm Reversal
                    </button>
                  </div>
                </form>
              )}

              {studentPayments.length === 0 ? (
                <p className="text-sm text-[#52525B] text-center py-8">
                  No payments recorded for this student yet.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {studentPayments.map((p) => {
                    const st = PAYMENT_STATUS_STYLES[p.paymentStatus];
                    return (
                      <div
                        key={p.id}
                        className="border border-neutral-200 rounded-xl p-3.5 bg-white space-y-2"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <p className="text-xs font-bold text-[#111318] tabular-nums">
                              {p.receiptNumber}
                            </p>
                            <p className="text-[11px] text-[#52525B]">
                              {p.paymentType}
                              {p.installmentNumber > 0 ? ` #${p.installmentNumber}` : ''} ·{' '}
                              {p.paymentMethod} · {formatShortDate(p.paymentDate)}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-black text-[#111318] tabular-nums">
                              {formatINR(p.amount)}
                            </p>
                            <span
                              className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold border ${st.bg} ${st.text} ${st.border}`}
                            >
                              {p.paymentStatus}
                            </span>
                          </div>
                        </div>
                        <div className="flex flex-wrap justify-end gap-2 pt-2 border-t border-neutral-100">
                          <button
                            type="button"
                            onClick={() => onViewReceipt(p)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold bg-[#F4F5F7] hover:bg-neutral-200 rounded-lg cursor-pointer"
                          >
                            <Printer className="w-3 h-3" /> Receipt
                          </button>
                          {p.paymentStatus !== 'REVERSED' && (
                            <button
                              type="button"
                              onClick={() => {
                                setReversingPay(p);
                                setReversalReason('');
                              }}
                              className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-lg cursor-pointer"
                            >
                              <RotateCcw className="w-3 h-3" /> Reverse
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}

          {tab === 'edit' && (
            <form onSubmit={handleSaveProfile} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Student Name</label>
                  <input
                    required
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Mobile Number</label>
                  <input
                    required
                    value={editMobile}
                    onChange={(e) => setEditMobile(e.target.value)}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">WhatsApp</label>
                  <input
                    value={editWhatsapp}
                    onChange={(e) => setEditWhatsapp(e.target.value)}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Email</label>
                  <input
                    type="email"
                    value={editEmail}
                    onChange={(e) => setEditEmail(e.target.value)}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Course Name</label>
                  <input
                    required
                    value={editCourse}
                    onChange={(e) => setEditCourse(e.target.value)}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Duration</label>
                  <input
                    required
                    value={editDuration}
                    onChange={(e) => setEditDuration(e.target.value)}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Total Course Fee (₹)</label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={editFee}
                    onChange={(e) => setEditFee(e.target.value)}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-xl tabular-nums"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Status</label>
                  <select
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value as EnrollmentStatus)}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-xl bg-white"
                  >
                    <option value="active">Active</option>
                    <option value="completed">Completed</option>
                    <option value="dropped">Dropped</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-semibold mb-1">Notes</label>
                <textarea
                  rows={3}
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-xl"
                />
              </div>
              <button
                type="submit"
                disabled={busy}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#FF8A00] text-[#08090C] font-bold rounded-xl cursor-pointer"
              >
                {busy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                Save Changes
              </button>
            </form>
          )}

          {tab === 'audit' && (
            <div className="space-y-2.5">
              {studentLogs.length === 0 ? (
                <p className="text-sm text-[#52525B] text-center py-8">No audit logs recorded yet.</p>
              ) : (
                studentLogs.map((log) => (
                  <div
                    key={log.id}
                    className="border border-neutral-200 rounded-xl p-3 bg-[#F8F9FA] text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-[#111318] inline-flex items-center gap-1.5">
                        <History className="w-3.5 h-3.5 text-[#FF8A00]" />
                        {log.action}
                      </span>
                      <span className="text-[10px] text-[#52525B]">
                        {formatDisplayDate(log.createdAt)}
                      </span>
                    </div>
                    <p className="text-[#52525B]">{log.details}</p>
                    <p className="text-[10px] text-neutral-400">By {log.actorEmail}</p>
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
