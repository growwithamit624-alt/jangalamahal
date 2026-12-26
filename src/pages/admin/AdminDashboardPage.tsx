import { useCallback, useEffect, useMemo, useState } from 'react';
import { Navigate } from 'react-router-dom';
import {
  collection,
  limit,
  onSnapshot,
  orderBy,
  query,
  type Timestamp,
} from 'firebase/firestore';
import { AlertCircle, CheckCircle2, Loader2, X } from 'lucide-react';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { db, isFirebaseConfigured } from '../../lib/firebase';
import { courseInterestOptions } from '../../data/courses';
import {
  type ActivityLogRecord,
  type AdminSectionId,
  type AdminUserRecord,
  type CourseRecord,
  type EnquiryRecord,
  type ManagedCourseStatus,
  type StaffMemberRecord,
  normalizeEnquiryDoc,
} from '../../types/admin';
import {
  type EmiInstallmentRecord,
  type PaymentAuditEntityType,
  type PaymentAuditLogRecord,
  type PaymentTransactionRecord,
  type StudentEnrollmentRecord,
  normalizeEnrollmentDoc,
  normalizeInstallmentDoc,
  normalizePaymentDoc,
  resolveInstallmentStatus,
} from '../../types/payments';
import { usePageMeta } from '../../hooks/usePageMeta';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { DashboardOverview } from '../../components/admin/DashboardOverview';
import { EnquiriesView } from '../../components/admin/EnquiriesView';
import { EnquiryDetailDrawer } from '../../components/admin/EnquiryDetailDrawer';
import { AddEnquiryModal } from '../../components/admin/AddEnquiryModal';
import { CourseManagementView } from '../../components/admin/CourseManagementView';
import { StaffManagementView } from '../../components/admin/StaffManagementView';
import { ReportsAnalyticsView } from '../../components/admin/ReportsAnalyticsView';
import { AdminSettingsView } from '../../components/admin/AdminSettingsView';
import { PaymentOverviewView } from '../../components/admin/payments/PaymentOverviewView';
import { StudentPaymentRecordsView } from '../../components/admin/payments/StudentPaymentRecordsView';
import { EmiManagementView } from '../../components/admin/payments/EmiManagementView';
import { DuePaymentsView } from '../../components/admin/payments/DuePaymentsView';
import { PaymentHistoryView } from '../../components/admin/payments/PaymentHistoryView';
import { PaymentReceiptsView } from '../../components/admin/payments/PaymentReceiptsView';
import { EnrollmentFormModal } from '../../components/admin/payments/EnrollmentFormModal';
import { RecordPaymentModal } from '../../components/admin/payments/RecordPaymentModal';
import { StudentPaymentProfileDrawer } from '../../components/admin/payments/StudentPaymentProfileDrawer';
import { PaymentReceiptModal } from '../../components/admin/payments/PaymentReceiptModal';

export function AdminDashboardPage() {
  usePageMeta({
    title: 'Admin Dashboard | Jangalmahal Digital Academy',
    description:
      'Private enquiry management CRM and admissions dashboard for Jangalmahal Digital Academy.',
  });

  const { user, authLoading, checkingRole, isAuthorizedAdmin, isBootstrapOwner, logout } =
    useAdminAuth();

  const [activeSection, setActiveSection] = useState<AdminSectionId>('dashboard');
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [courses, setCourses] = useState<CourseRecord[]>([]);
  const [staffList, setStaffList] = useState<StaffMemberRecord[]>([]);
  const [adminsList, setAdminsList] = useState<AdminUserRecord[]>([]);
  const [activityLogs, setActivityLogs] = useState<ActivityLogRecord[]>([]);

  // Payment Management Firestore state
  const [enrollments, setEnrollments] = useState<StudentEnrollmentRecord[]>([]);
  const [installments, setInstallments] = useState<EmiInstallmentRecord[]>([]);
  const [payments, setPayments] = useState<PaymentTransactionRecord[]>([]);
  const [paymentAuditLogs, setPaymentAuditLogs] = useState<PaymentAuditLogRecord[]>([]);

  const [loadingData, setLoadingData] = useState(true);
  const [listenerError, setListenerError] = useState<string | null>(null);
  const [selectedEnquiryId, setSelectedEnquiryId] = useState<string | null>(null);
  const [addModalOpen, setAddModalOpen] = useState(false);

  // Payment Management modals & drawers
  const [enrollmentModalOpen, setEnrollmentModalOpen] = useState(false);
  const [enrollmentPrefillEnquiry, setEnrollmentPrefillEnquiry] = useState<EnquiryRecord | null>(
    null
  );
  const [recordPaymentOpen, setRecordPaymentOpen] = useState(false);
  const [paymentPrefillStudentId, setPaymentPrefillStudentId] = useState<string | null>(null);
  const [paymentPrefillInstId, setPaymentPrefillInstId] = useState<string | null>(null);
  const [selectedStudentDocId, setSelectedStudentDocId] = useState<string | null>(null);
  const [receiptModalPayment, setReceiptModalPayment] = useState<PaymentTransactionRecord | null>(
    null
  );
  const [receiptAutoPrint, setReceiptAutoPrint] = useState(false);
  const [historyInitialSearch, setHistoryInitialSearch] = useState('');

  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const showFeedback = useCallback((message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // Attach real-time Firestore listeners ONLY after verified admin authorization
  useEffect(() => {
    if (!isFirebaseConfigured || !user || !isAuthorizedAdmin) {
      return;
    }

    setLoadingData(true);
    setListenerError(null);

    const unsubEnquiries = onSnapshot(
      query(collection(db, 'enquiries'), orderBy('createdAt', 'desc'), limit(500)),
      (snap) => {
        const next = snap.docs.map((d) =>
          normalizeEnquiryDoc(d.id, d.data() as Record<string, unknown>)
        );
        setEnquiries(next);
        setLoadingData(false);
      },
      () => {
        setListenerError(
          'Unable to stream enquiries. Verify your administrator permissions and internet connection.'
        );
        setLoadingData(false);
      }
    );

    const unsubCourses = onSnapshot(
      query(collection(db, 'courses'), orderBy('createdAt', 'desc'), limit(100)),
      (snap) => {
        const next: CourseRecord[] = snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            title: String(data.title ?? ''),
            category: String(data.category ?? ''),
            duration: String(data.duration ?? ''),
            status: (data.status as ManagedCourseStatus) || 'active',
            description: String(data.description ?? ''),
            createdAt: (data.createdAt as Timestamp | null) ?? null,
            updatedAt: (data.updatedAt as Timestamp | null) ?? null,
          };
        });
        setCourses(next);
      },
      () => {
        // Non-blocking fallback
      }
    );

    const unsubStaff = onSnapshot(
      query(collection(db, 'staff'), orderBy('createdAt', 'desc'), limit(100)),
      (snap) => {
        const next: StaffMemberRecord[] = snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            name: String(data.name ?? ''),
            role: String(data.role ?? ''),
            phone: String(data.phone ?? ''),
            email: String(data.email ?? ''),
            active: Boolean(data.active),
            createdAt: (data.createdAt as Timestamp | null) ?? null,
            updatedAt: (data.updatedAt as Timestamp | null) ?? null,
          };
        });
        setStaffList(next);
      },
      () => {
        // Non-blocking fallback
      }
    );

    const unsubLogs = onSnapshot(
      query(collection(db, 'activity_logs'), orderBy('createdAt', 'desc'), limit(200)),
      (snap) => {
        const next: ActivityLogRecord[] = snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            enquiryId: String(data.enquiryId ?? ''),
            studentName: String(data.studentName ?? ''),
            action: String(data.action ?? ''),
            details: String(data.details ?? ''),
            actorUid: String(data.actorUid ?? ''),
            actorEmail: String(data.actorEmail ?? ''),
            createdAt: (data.createdAt as Timestamp | null) ?? null,
          };
        });
        setActivityLogs(next);
      },
      () => {
        // Non-blocking fallback
      }
    );

    let unsubAdmins: (() => void) | undefined;
    if (isBootstrapOwner) {
      unsubAdmins = onSnapshot(
        query(collection(db, 'admins'), orderBy('createdAt', 'desc'), limit(100)),
        (snap) => {
          const next: AdminUserRecord[] = snap.docs.map((d) => {
            const data = d.data();
            return {
              id: d.id,
              email: String(data.email ?? ''),
              name: String(data.name ?? ''),
              role: 'admin',
              active: Boolean(data.active),
              createdAt: (data.createdAt as Timestamp | null) ?? null,
            };
          });
          setAdminsList(next);
        },
        () => {
          // Non-blocking fallback
        }
      );
    }

    const unsubEnrollments = onSnapshot(
      query(collection(db, 'student_enrollments'), orderBy('createdAt', 'desc'), limit(300)),
      (snap) => {
        setEnrollments(
          snap.docs.map((d) => normalizeEnrollmentDoc(d.id, d.data() as Record<string, unknown>))
        );
      },
      () => {
        // Non-blocking fallback
      }
    );

    const unsubInstallments = onSnapshot(
      query(collection(db, 'emi_installments'), orderBy('dueDate', 'asc'), limit(1000)),
      (snap) => {
        setInstallments(
          snap.docs.map((d) => normalizeInstallmentDoc(d.id, d.data() as Record<string, unknown>))
        );
      },
      () => {
        // Non-blocking fallback
      }
    );

    const unsubPayments = onSnapshot(
      query(collection(db, 'payments'), orderBy('createdAt', 'desc'), limit(500)),
      (snap) => {
        setPayments(
          snap.docs.map((d) => normalizePaymentDoc(d.id, d.data() as Record<string, unknown>))
        );
      },
      () => {
        // Non-blocking fallback
      }
    );

    const unsubPaymentLogs = onSnapshot(
      query(collection(db, 'payment_audit_logs'), orderBy('createdAt', 'desc'), limit(200)),
      (snap) => {
        const next: PaymentAuditLogRecord[] = snap.docs.map((d) => {
          const data = d.data();
          const et = String(data.entityType ?? 'payment');
          const entityType: PaymentAuditEntityType =
            et === 'enrollment' || et === 'installment' ? et : 'payment';
          return {
            id: d.id,
            entityType,
            entityId: String(data.entityId ?? ''),
            studentDocId: String(data.studentDocId ?? ''),
            studentName: String(data.studentName ?? ''),
            action: String(data.action ?? ''),
            details: String(data.details ?? ''),
            actorUid: String(data.actorUid ?? ''),
            actorEmail: String(data.actorEmail ?? ''),
            createdAt: (data.createdAt as Timestamp | null) ?? null,
          };
        });
        setPaymentAuditLogs(next);
      },
      () => {
        // Non-blocking fallback
      }
    );

    return () => {
      unsubEnquiries();
      unsubCourses();
      unsubStaff();
      unsubLogs();
      unsubEnrollments();
      unsubInstallments();
      unsubPayments();
      unsubPaymentLogs();
      if (unsubAdmins) unsubAdmins();
    };
  }, [user, isAuthorizedAdmin, isBootstrapOwner]);

  const counts = useMemo(() => {
    let newEnquiries = 0;
    let followUps = 0;
    let admissions = 0;
    for (const e of enquiries) {
      if (e.status === 'New Enquiry') newEnquiries += 1;
      if (
        (e.status === 'Follow-up Required' ||
          e.status === 'Interested' ||
          Boolean(e.followUpDate)) &&
        e.status !== 'Admission Confirmed' &&
        e.status !== 'Closed'
      ) {
        followUps += 1;
      }
      if (e.status === 'Admission Confirmed') admissions += 1;
    }
    let duePayments = 0;
    let overduePayments = 0;
    for (const inst of installments) {
      const live = resolveInstallmentStatus(inst);
      if (live === 'OVERDUE') overduePayments += 1;
      if (live !== 'PAID') duePayments += 1;
    }
    return { newEnquiries, followUps, admissions, duePayments, overduePayments };
  }, [enquiries, installments]);

  const mergedCourseOptions = useMemo(() => {
    const set = new Set<string>(courseInterestOptions);
    courses.forEach((c) => {
      if (c.status !== 'archived' && c.title) set.add(c.title);
    });
    return Array.from(set);
  }, [courses]);

  const selectedEnquiry = useMemo(
    () => enquiries.find((e) => e.id === selectedEnquiryId) || null,
    [enquiries, selectedEnquiryId]
  );

  const selectedStudentEnrollment = useMemo(
    () => enrollments.find((s) => s.id === selectedStudentDocId) || null,
    [enrollments, selectedStudentDocId]
  );

  const openRecordPayment = useCallback((studentDocId?: string, installmentId?: string) => {
    setPaymentPrefillStudentId(studentDocId || null);
    setPaymentPrefillInstId(installmentId || null);
    setRecordPaymentOpen(true);
  }, []);

  const openEnrollmentModal = useCallback((enquiry?: EnquiryRecord | null) => {
    setEnrollmentPrefillEnquiry(enquiry || null);
    setEnrollmentModalOpen(true);
  }, []);

  const openReceiptModal = useCallback(
    (payment: PaymentTransactionRecord, autoPrint = false) => {
      setReceiptAutoPrint(autoPrint);
      setReceiptModalPayment(payment);
    },
    []
  );

  // Route Guard: Block until Auth + Role verification completes
  if (authLoading || checkingRole) {
    return (
      <div className="min-h-screen bg-[#0C0E13] text-white flex flex-col items-center justify-center p-6">
        <Loader2 className="w-8 h-8 text-[#FF8A00] animate-spin" aria-hidden="true" />
        <p className="mt-3 text-sm text-[#A1A1AA]">Verifying administrator access...</p>
      </div>
    );
  }

  if (!user || !isAuthorizedAdmin) {
    return <Navigate to="/admin/login" replace />;
  }

  const actor = {
    uid: user.uid,
    email: user.email || 'admin@jangalmahaldigitalacademy.in',
  };

  return (
    <AdminLayout
      activeSection={activeSection}
      onSelectSection={setActiveSection}
      onLogout={() => {
        void logout();
      }}
      onOpenNewEnquiry={() => setAddModalOpen(true)}
      onOpenRecordPayment={() => openRecordPayment()}
      adminEmail={actor.email}
      isBootstrapOwner={isBootstrapOwner}
      counts={counts}
    >
      {/* Floating Toast Notification */}
      {toast && (
        <div
          role="status"
          className={`fixed bottom-5 right-5 z-50 max-w-sm rounded-xl border px-4 py-3 shadow-xl flex items-center gap-2.5 text-xs font-semibold ${
            toast.type === 'error'
              ? 'bg-rose-50 border-rose-200 text-rose-800'
              : 'bg-[#111318] border-[#FF8A00]/40 text-white'
          }`}
        >
          {toast.type === 'error' ? (
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-[#FF8A00] shrink-0" />
          )}
          <span>{toast.message}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="ml-1 opacity-70 hover:opacity-100 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {listenerError && (
        <div
          role="alert"
          className="mb-5 rounded-xl bg-rose-50 border border-rose-200 p-4 flex items-start gap-2.5 text-xs text-rose-800"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{listenerError}</span>
        </div>
      )}

      {loadingData ? (
        <div className="bg-white border border-neutral-200 rounded-2xl p-12 flex flex-col items-center justify-center">
          <Loader2 className="w-7 h-7 text-[#FF8A00] animate-spin" />
          <p className="mt-3 text-sm text-[#52525B]">Syncing real-time academy records...</p>
        </div>
      ) : (
        <>
          {activeSection === 'dashboard' && (
            <DashboardOverview
              enquiries={enquiries}
              onSelectEnquiry={(enq) => setSelectedEnquiryId(enq.id)}
              onNavigate={setActiveSection}
            />
          )}

          {activeSection === 'all-enquiries' && (
            <EnquiriesView
              preset="all"
              enquiries={enquiries}
              courseOptions={mergedCourseOptions}
              actor={actor}
              onSelectEnquiry={(enq) => setSelectedEnquiryId(enq.id)}
              onFeedback={showFeedback}
            />
          )}

          {activeSection === 'new-enquiries' && (
            <EnquiriesView
              preset="new"
              enquiries={enquiries}
              courseOptions={mergedCourseOptions}
              actor={actor}
              onSelectEnquiry={(enq) => setSelectedEnquiryId(enq.id)}
              onFeedback={showFeedback}
            />
          )}

          {activeSection === 'follow-ups' && (
            <EnquiriesView
              preset="follow-ups"
              enquiries={enquiries}
              courseOptions={mergedCourseOptions}
              actor={actor}
              onSelectEnquiry={(enq) => setSelectedEnquiryId(enq.id)}
              onFeedback={showFeedback}
            />
          )}

          {activeSection === 'admissions' && (
            <EnquiriesView
              preset="admissions"
              enquiries={enquiries}
              courseOptions={mergedCourseOptions}
              actor={actor}
              onSelectEnquiry={(enq) => setSelectedEnquiryId(enq.id)}
              onFeedback={showFeedback}
            />
          )}

          {activeSection === 'payment-overview' && (
            <PaymentOverviewView
              enrollments={enrollments}
              installments={installments}
              payments={payments}
              onRecordPayment={() => openRecordPayment()}
              onAddStudent={() => openEnrollmentModal(null)}
              onViewReceipt={(pay) => openReceiptModal(pay, false)}
              onNavigate={setActiveSection}
            />
          )}

          {activeSection === 'payment-students' && (
            <StudentPaymentRecordsView
              enrollments={enrollments}
              installments={installments}
              onAddStudent={() => openEnrollmentModal(null)}
              onSelectStudent={(student) => setSelectedStudentDocId(student.id)}
              onRecordPayment={(studentDocId) => openRecordPayment(studentDocId)}
            />
          )}

          {activeSection === 'payment-emi' && (
            <EmiManagementView
              installments={installments}
              actor={actor}
              onRecordEmiPayment={(studentDocId, instId) => openRecordPayment(studentDocId, instId)}
              onFeedback={showFeedback}
            />
          )}

          {activeSection === 'payment-dues' && (
            <DuePaymentsView
              enrollments={enrollments}
              installments={installments}
              payments={payments}
              onViewStudent={(student) => setSelectedStudentDocId(student.id)}
              onViewHistory={(studentQuery) => {
                setHistoryInitialSearch(studentQuery);
                setActiveSection('payment-history');
              }}
              onRecordPayment={(studentDocId, instId) => openRecordPayment(studentDocId, instId)}
              onPrintReceipt={(pay) => openReceiptModal(pay, true)}
            />
          )}

          {activeSection === 'payment-history' && (
            <PaymentHistoryView
              payments={payments}
              enrollments={enrollments}
              installments={installments}
              initialSearch={historyInitialSearch}
              actor={actor}
              onViewReceipt={(pay) => openReceiptModal(pay, false)}
              onFeedback={showFeedback}
            />
          )}

          {activeSection === 'payment-receipts' && (
            <PaymentReceiptsView
              payments={payments}
              onViewReceipt={(pay, autoPrint) => openReceiptModal(pay, Boolean(autoPrint))}
            />
          )}

          {activeSection === 'courses' && (
            <CourseManagementView
              courses={courses}
              enquiries={enquiries}
              onFeedback={showFeedback}
            />
          )}

          {activeSection === 'staff' && (
            <StaffManagementView
              staffList={staffList}
              adminsList={adminsList}
              enquiries={enquiries}
              isBootstrapOwner={isBootstrapOwner}
              onFeedback={showFeedback}
            />
          )}

          {activeSection === 'reports' && <ReportsAnalyticsView enquiries={enquiries} />}

          {activeSection === 'settings' && (
            <AdminSettingsView
              adminEmail={actor.email}
              adminUid={actor.uid}
              isBootstrapOwner={isBootstrapOwner}
              onLogout={() => {
                void logout();
              }}
            />
          )}
        </>
      )}

      {/* Slide-over Detail Drawer */}
      <EnquiryDetailDrawer
        enquiry={selectedEnquiry}
        staffList={staffList}
        courseOptions={mergedCourseOptions}
        activityLogs={activityLogs}
        enrollments={enrollments}
        installments={installments}
        payments={payments}
        actor={actor}
        onClose={() => setSelectedEnquiryId(null)}
        onFeedback={showFeedback}
        onOpenEnrollmentFromEnquiry={(enq) => openEnrollmentModal(enq)}
        onRecordPaymentForStudent={(studentDocId, instId) => openRecordPayment(studentDocId, instId)}
        onViewReceipt={(pay) => openReceiptModal(pay, false)}
      />

      {/* Add Manual Enquiry Modal */}
      <AddEnquiryModal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        courseOptions={mergedCourseOptions}
        staffList={staffList}
        actor={actor}
        onSuccess={(msg) => showFeedback(msg, 'success')}
      />

      {/* Create Student Payment Profile / Enrollment Modal */}
      <EnrollmentFormModal
        open={enrollmentModalOpen}
        onClose={() => {
          setEnrollmentModalOpen(false);
          setEnrollmentPrefillEnquiry(null);
        }}
        existingEnrollments={enrollments}
        existingPayments={payments}
        courseOptions={mergedCourseOptions}
        prefillEnquiry={enrollmentPrefillEnquiry}
        actor={actor}
        onCreated={({ studentId, createdReceipts }) => {
          setEnrollmentModalOpen(false);
          setEnrollmentPrefillEnquiry(null);
          showFeedback(`Created payment profile (${studentId}).`, 'success');
          if (createdReceipts.length > 0) {
            openReceiptModal(createdReceipts[createdReceipts.length - 1], false);
          }
        }}
        onError={(msg) => showFeedback(msg, 'error')}
      />

      {/* Record New Payment Modal */}
      <RecordPaymentModal
        open={recordPaymentOpen}
        onClose={() => {
          setRecordPaymentOpen(false);
          setPaymentPrefillStudentId(null);
          setPaymentPrefillInstId(null);
        }}
        enrollments={enrollments}
        installments={installments}
        payments={payments}
        prefillStudentDocId={paymentPrefillStudentId}
        prefillInstallmentId={paymentPrefillInstId}
        actor={actor}
        onSuccess={(receipt) => {
          setRecordPaymentOpen(false);
          setPaymentPrefillStudentId(null);
          setPaymentPrefillInstId(null);
          showFeedback(`Payment recorded · Receipt ${receipt.receiptNumber}`, 'success');
          openReceiptModal(receipt, false);
        }}
        onError={(msg) => showFeedback(msg, 'error')}
      />

      {/* Student Payment Profile Drawer */}
      <StudentPaymentProfileDrawer
        student={selectedStudentEnrollment}
        installments={installments}
        payments={payments}
        auditLogs={paymentAuditLogs}
        actor={actor}
        onClose={() => setSelectedStudentDocId(null)}
        onRecordPayment={(studentDocId, instId) => openRecordPayment(studentDocId, instId)}
        onViewReceipt={(pay) => openReceiptModal(pay, false)}
        onFeedback={showFeedback}
      />

      {/* Official Printable A4 Payment Receipt Modal */}
      <PaymentReceiptModal
        payment={receiptModalPayment}
        autoPrint={receiptAutoPrint}
        onClose={() => {
          setReceiptModalPayment(null);
          setReceiptAutoPrint(false);
        }}
      />
    </AdminLayout>
  );
}
