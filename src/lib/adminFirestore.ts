import {
  deleteDoc,
  doc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';
import {
  type CourseRecord,
  type EnquiryRecord,
  type EnquiryStatus,
  type ManagedCourseStatus,
  type StaffMemberRecord,
  formatDisplayDate,
} from '../types/admin';
import { coursesData } from '../data/courses';

export interface ActorIdentity {
  uid: string;
  email: string;
}

export interface CreateEnquiryInput {
  studentName: string;
  guardianName?: string;
  mobileNumber: string;
  whatsappNumber?: string;
  email?: string;
  courseInterested: string;
  district?: string;
  educationalQualification: string;
  message?: string;
  source?: string;
  status?: EnquiryStatus;
  assignedStaffId?: string;
  assignedStaffName?: string;
  adminNotes?: string;
  followUpDate?: string;
}

export function generateRecordId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}_${Date.now()}_${rand}`;
}

export async function createEnquiryRecord(
  input: CreateEnquiryInput,
  actor?: ActorIdentity
): Promise<string> {
  const enquiryId = generateRecordId('enq');
  const path = `enquiries/${enquiryId}`;
  const payload = {
    studentName: input.studentName.trim().slice(0, 100),
    guardianName: (input.guardianName ?? '').trim().slice(0, 100),
    mobileNumber: input.mobileNumber.trim().slice(0, 15),
    whatsappNumber: (input.whatsappNumber ?? '').trim().slice(0, 15),
    email: (input.email ?? '').trim().slice(0, 150),
    courseInterested: input.courseInterested.trim().slice(0, 100),
    district: (input.district ?? '').trim().slice(0, 80),
    educationalQualification: input.educationalQualification.trim().slice(0, 120),
    message: (input.message ?? '').trim().slice(0, 1000),
    source: (input.source ?? 'Website Admission Form').trim().slice(0, 80),
    status: input.status ?? 'New Enquiry',
    assignedStaffId: (input.assignedStaffId ?? '').trim().slice(0, 128),
    assignedStaffName: (input.assignedStaffName ?? '').trim().slice(0, 100),
    adminNotes: (input.adminNotes ?? '').trim().slice(0, 2000),
    followUpDate: (input.followUpDate ?? '').trim().slice(0, 30),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'enquiries', enquiryId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }

  if (actor) {
    await logEnquiryActivity({
      enquiryId,
      studentName: payload.studentName,
      action: 'Manual Enquiry Created',
      details: `Created enquiry for ${payload.courseInterested} (${payload.status}) via ${payload.source}.`,
      actor,
    });
  }

  return enquiryId;
}

export async function updateEnquiryRecord(
  current: EnquiryRecord,
  patch: Partial<Omit<EnquiryRecord, 'id' | 'createdAt' | 'updatedAt'>>,
  actor: ActorIdentity
): Promise<void> {
  const path = `enquiries/${current.id}`;

  const nextPayload = {
    studentName: (patch.studentName ?? current.studentName).trim().slice(0, 100),
    guardianName: (patch.guardianName ?? current.guardianName).trim().slice(0, 100),
    mobileNumber: (patch.mobileNumber ?? current.mobileNumber).trim().slice(0, 15),
    whatsappNumber: (patch.whatsappNumber ?? current.whatsappNumber).trim().slice(0, 15),
    email: (patch.email ?? current.email).trim().slice(0, 150),
    courseInterested: (patch.courseInterested ?? current.courseInterested).trim().slice(0, 100),
    district: (patch.district ?? current.district).trim().slice(0, 80),
    educationalQualification: (
      patch.educationalQualification ?? current.educationalQualification
    )
      .trim()
      .slice(0, 120),
    message: (patch.message ?? current.message).trim().slice(0, 1000),
    source: (patch.source ?? current.source ?? 'Website Admission Form').trim().slice(0, 80),
    status: patch.status ?? current.status,
    assignedStaffId: (patch.assignedStaffId ?? current.assignedStaffId).trim().slice(0, 128),
    assignedStaffName: (patch.assignedStaffName ?? current.assignedStaffName).trim().slice(0, 100),
    adminNotes: (patch.adminNotes ?? current.adminNotes).trim().slice(0, 2000),
    followUpDate: (patch.followUpDate ?? current.followUpDate).trim().slice(0, 30),
    updatedAt: serverTimestamp(),
  };

  try {
    await updateDoc(doc(db, 'enquiries', current.id), nextPayload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }

  const changeDescriptions: string[] = [];
  if (nextPayload.status !== current.status) {
    changeDescriptions.push(`Status: ${current.status} -> ${nextPayload.status}`);
  }
  if (nextPayload.assignedStaffName !== current.assignedStaffName) {
    changeDescriptions.push(
      `Assigned Staff: ${current.assignedStaffName || 'Unassigned'} -> ${
        nextPayload.assignedStaffName || 'Unassigned'
      }`
    );
  }
  if (nextPayload.followUpDate !== current.followUpDate) {
    changeDescriptions.push(
      `Follow-up Date: ${current.followUpDate || 'None'} -> ${nextPayload.followUpDate || 'Cleared'}`
    );
  }
  if (nextPayload.adminNotes !== current.adminNotes) {
    changeDescriptions.push('Updated internal admin notes');
  }
  if (
    nextPayload.studentName !== current.studentName ||
    nextPayload.mobileNumber !== current.mobileNumber ||
    nextPayload.whatsappNumber !== current.whatsappNumber ||
    nextPayload.email !== current.email ||
    nextPayload.courseInterested !== current.courseInterested ||
    nextPayload.district !== current.district ||
    nextPayload.educationalQualification !== current.educationalQualification
  ) {
    changeDescriptions.push('Edited student profile / course details');
  }

  if (changeDescriptions.length > 0) {
    await logEnquiryActivity({
      enquiryId: current.id,
      studentName: nextPayload.studentName,
      action:
        changeDescriptions.length === 1 && nextPayload.status !== current.status
          ? 'Status Updated'
          : 'Enquiry Updated',
      details: changeDescriptions.join(' • ').slice(0, 500),
      actor,
    });
  }
}

export async function deleteEnquiryRecord(
  enquiry: EnquiryRecord,
  actor: ActorIdentity
): Promise<void> {
  const path = `enquiries/${enquiry.id}`;
  try {
    await deleteDoc(doc(db, 'enquiries', enquiry.id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }

  await logEnquiryActivity({
    enquiryId: enquiry.id,
    studentName: enquiry.studentName || 'Unknown Student',
    action: 'Enquiry Deleted',
    details: `Deleted enquiry (${enquiry.courseInterested}, ${enquiry.mobileNumber}).`,
    actor,
  });
}

export async function logEnquiryActivity(params: {
  enquiryId: string;
  studentName: string;
  action: string;
  details: string;
  actor: ActorIdentity;
}): Promise<void> {
  const logId = generateRecordId('log');
  const path = `activity_logs/${logId}`;
  try {
    await setDoc(doc(db, 'activity_logs', logId), {
      enquiryId: params.enquiryId.slice(0, 128),
      studentName: (params.studentName || 'Student').slice(0, 100),
      action: params.action.slice(0, 80),
      details: params.details.slice(0, 500),
      actorUid: params.actor.uid,
      actorEmail: params.actor.email.slice(0, 150),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function saveCourseRecord(
  input: {
    id?: string;
    title: string;
    category: string;
    duration: string;
    status: ManagedCourseStatus;
    description: string;
  },
  isUpdate: boolean
): Promise<string> {
  const courseId = input.id || generateRecordId('crs');
  const path = `courses/${courseId}`;
  try {
    if (isUpdate) {
      await updateDoc(doc(db, 'courses', courseId), {
        title: input.title.trim().slice(0, 120),
        category: input.category.trim().slice(0, 80),
        duration: input.duration.trim().slice(0, 60),
        status: input.status,
        description: input.description.trim().slice(0, 1000),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, 'courses', courseId), {
        title: input.title.trim().slice(0, 120),
        category: input.category.trim().slice(0, 80),
        duration: input.duration.trim().slice(0, 60),
        status: input.status,
        description: input.description.trim().slice(0, 1000),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, isUpdate ? OperationType.UPDATE : OperationType.CREATE, path);
  }
  return courseId;
}

export async function removeCourseRecord(courseId: string): Promise<void> {
  const path = `courses/${courseId}`;
  try {
    await deleteDoc(doc(db, 'courses', courseId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function syncOfficialCatalogCourses(existing: CourseRecord[]): Promise<number> {
  const existingByTitle = new Map(existing.map((c) => [c.title.trim().toLowerCase(), c]));
  let updatedOrAdded = 0;

  for (const item of coursesData) {
    const mappedStatus: ManagedCourseStatus =
      item.status === 'coming_soon' ? 'coming_soon' : 'active';
    const match = existingByTitle.get(item.title.trim().toLowerCase());
    if (match) {
      if (match.status === 'coming_soon' && mappedStatus === 'active') {
        await saveCourseRecord(
          {
            id: match.id,
            title: match.title,
            category: match.category,
            duration: match.duration,
            status: 'active',
            description: match.description,
          },
          true
        );
        updatedOrAdded += 1;
      }
      continue;
    }
    await saveCourseRecord(
      {
        id: item.id,
        title: item.title,
        category: item.categoryLabel,
        duration: item.duration,
        status: mappedStatus,
        description: item.shortDescription,
      },
      false
    );
    updatedOrAdded += 1;
  }

  return updatedOrAdded;
}

export async function saveStaffMemberRecord(
  input: {
    id?: string;
    name: string;
    role: string;
    phone: string;
    email: string;
    active: boolean;
  },
  isUpdate: boolean
): Promise<string> {
  const staffId = input.id || generateRecordId('stf');
  const path = `staff/${staffId}`;
  try {
    if (isUpdate) {
      await updateDoc(doc(db, 'staff', staffId), {
        name: input.name.trim().slice(0, 100),
        role: input.role.trim().slice(0, 80),
        phone: input.phone.trim().slice(0, 15),
        email: input.email.trim().slice(0, 150),
        active: input.active,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, 'staff', staffId), {
        name: input.name.trim().slice(0, 100),
        role: input.role.trim().slice(0, 80),
        phone: input.phone.trim().slice(0, 15),
        email: input.email.trim().slice(0, 150),
        active: input.active,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, isUpdate ? OperationType.UPDATE : OperationType.CREATE, path);
  }
  return staffId;
}

export async function removeStaffMemberRecord(staffId: string): Promise<void> {
  const path = `staff/${staffId}`;
  try {
    await deleteDoc(doc(db, 'staff', staffId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveAdminUserRecord(
  input: {
    uid: string;
    email: string;
    name: string;
    active: boolean;
  },
  isUpdate: boolean
): Promise<void> {
  const cleanUid = input.uid.trim();
  const path = `admins/${cleanUid}`;
  try {
    if (isUpdate) {
      await updateDoc(doc(db, 'admins', cleanUid), {
        email: input.email.trim().slice(0, 150),
        name: input.name.trim().slice(0, 100),
        role: 'admin',
        active: input.active,
      });
    } else {
      await setDoc(doc(db, 'admins', cleanUid), {
        email: input.email.trim().slice(0, 150),
        name: input.name.trim().slice(0, 100),
        role: 'admin',
        active: input.active,
        createdAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, isUpdate ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function removeAdminUserRecord(uid: string): Promise<void> {
  const path = `admins/${uid}`;
  try {
    await deleteDoc(doc(db, 'admins', uid));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

function escapeCsvCell(value: string): string {
  const str = String(value ?? '');
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function exportEnquiriesToCsv(
  enquiries: EnquiryRecord[],
  filenamePrefix = 'jda-enquiries'
): void {
  const headers = [
    'Reference ID',
    'Student Name',
    'Guardian Name',
    'Mobile Number',
    'WhatsApp Number',
    'Email Address',
    'Interested Course',
    'Location / District',
    'Educational Qualification',
    'Enquiry Date',
    'Enquiry Source',
    'Current Status',
    'Assigned Staff Member',
    'Follow-up Date',
    'Student Message',
    'Admin Notes',
  ];

  const rows = enquiries.map((e) => [
    e.id,
    e.studentName,
    e.guardianName,
    e.mobileNumber,
    e.whatsappNumber,
    e.email,
    e.courseInterested,
    e.district,
    e.educationalQualification,
    formatDisplayDate(e.createdAt),
    e.source,
    e.status,
    e.assignedStaffName,
    e.followUpDate,
    e.message,
    e.adminNotes,
  ]);

  const csvContent =
    '\uFEFF' +
    [headers, ...rows].map((row) => row.map((cell) => escapeCsvCell(cell)).join(',')).join('\r\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const todayStr = new Date().toISOString().slice(0, 10);
  link.href = url;
  link.setAttribute('download', `${filenamePrefix}-${todayStr}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function getActiveStaffNameMap(staff: StaffMemberRecord[]): Map<string, StaffMemberRecord> {
  const map = new Map<string, StaffMemberRecord>();
  for (const s of staff) {
    map.set(s.id, s);
  }
  return map;
}
