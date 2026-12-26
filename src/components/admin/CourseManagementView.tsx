import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Edit2,
  Loader2,
  Plus,
  RefreshCw,
  Trash2,
  X,
} from 'lucide-react';
import type {
  CourseRecord,
  EnquiryRecord,
  ManagedCourseStatus,
} from '../../types/admin';
import {
  removeCourseRecord,
  saveCourseRecord,
  syncOfficialCatalogCourses,
} from '../../lib/adminFirestore';
import { ADMISSION_STATUS_LABEL } from '../../data/courses';

interface CourseManagementViewProps {
  courses: CourseRecord[];
  enquiries: EnquiryRecord[];
  onFeedback: (msg: string, type?: 'success' | 'error') => void;
}

export function CourseManagementView({
  courses,
  enquiries,
  onFeedback,
}: CourseManagementViewProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<CourseRecord | null>(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [duration, setDuration] = useState('6 Months');
  const [status, setStatus] = useState<ManagedCourseStatus>('active');
  const [description, setDescription] = useState('');
  const [saving, setSaving] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const enquiryCountByCourse = useMemo(() => {
    const map = new Map<string, number>();
    for (const e of enquiries) {
      map.set(e.courseInterested, (map.get(e.courseInterested) || 0) + 1);
    }
    return map;
  }, [enquiries]);

  const openCreateModal = () => {
    setEditingCourse(null);
    setTitle('');
    setCategory('Technology & AI');
    setDuration('6 Months');
    setStatus('active');
    setDescription('');
    setModalOpen(true);
  };

  const openEditModal = (course: CourseRecord) => {
    setEditingCourse(course);
    setTitle(course.title);
    setCategory(course.category);
    setDuration(course.duration);
    setStatus(course.status === 'archived' ? 'archived' : 'active');
    setDescription(course.description);
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim().length < 2 || category.trim().length < 2 || duration.trim().length < 2) {
      onFeedback('Title, Category, and Duration are required.', 'error');
      return;
    }

    setSaving(true);
    try {
      await saveCourseRecord(
        {
          id: editingCourse?.id,
          title,
          category,
          duration,
          status,
          description,
        },
        Boolean(editingCourse)
      );
      onFeedback(
        editingCourse ? `Updated course "${title.trim()}".` : `Added course "${title.trim()}".`,
        'success'
      );
      setModalOpen(false);
    } catch {
      onFeedback('Could not save course record. Verify permissions and inputs.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleSyncCatalog = async () => {
    setSyncing(true);
    try {
      const added = await syncOfficialCatalogCourses(courses);
      onFeedback(
        added > 0
          ? `Synced ${added} official website ${added === 1 ? 'course' : 'courses'} in Firestore.`
          : 'All official website courses are already up to date.',
        'success'
      );
    } catch {
      onFeedback('Failed to sync official courses.', 'error');
    } finally {
      setSyncing(false);
    }
  };

  const handleDelete = async (course: CourseRecord) => {
    setDeletingId(course.id);
    try {
      await removeCourseRecord(course.id);
      onFeedback(`Removed course "${course.title}".`, 'success');
    } catch {
      onFeedback('Failed to remove course.', 'error');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="bg-white border border-neutral-200 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4 shadow-[0_2px_10px_rgba(17,19,24,0.03)]">
        <div>
          <h2 className="text-base font-bold text-[#111318]">Managed Course Directory</h2>
          <p className="text-xs text-[#52525B] mt-0.5">
            Track enquiry demand per course and add custom programs for internal CRM assignment.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={syncing}
            onClick={handleSyncCatalog}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#111318] bg-[#F4F5F7] hover:bg-neutral-200/80 border border-neutral-200 rounded-xl cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`} />
            Sync Website Courses
          </button>

          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#08090C] bg-[#FF8A00] hover:bg-[#FFA02E] rounded-xl cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add Course
          </button>
        </div>
      </div>

      {/* Courses List */}
      {courses.length === 0 ? (
        <div className="bg-white border border-neutral-200 rounded-2xl p-10 text-center space-y-3">
          <BookOpen className="w-8 h-8 text-[#FF8A00] mx-auto" />
          <p className="text-sm font-semibold text-[#111318]">
            No courses saved in Firestore directory yet
          </p>
          <p className="text-xs text-[#52525B] max-w-md mx-auto">
            Click <strong>Sync Website Courses</strong> above to load the official Jangalmahal
            Digital Academy programs into your CRM directory, or add a new course manually.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {courses.map((course) => {
            const count = enquiryCountByCourse.get(course.title) || 0;
            const isArchived = course.status === 'archived';
            const statusColor = isArchived
              ? 'bg-neutral-100 text-neutral-600 border-neutral-300'
              : 'bg-emerald-600 text-white border-emerald-600';
            const statusLabel = isArchived ? 'Archived' : ADMISSION_STATUS_LABEL;
            return (
              <div
                key={course.id}
                className="bg-white border border-neutral-200 rounded-2xl p-5 flex flex-col justify-between shadow-[0_2px_10px_rgba(17,19,24,0.03)]"
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#FF8A00]">
                      {course.category}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide rounded-full border whitespace-nowrap ${statusColor}`}
                    >
                      {!isArchived && (
                        <span className="w-1.5 h-1.5 rounded-full bg-white" aria-hidden="true" />
                      )}
                      {statusLabel}
                    </span>
                  </div>
                  <h3 className="mt-2 text-base font-bold text-[#111318]">{course.title}</h3>
                  <p className="mt-1 text-xs font-medium text-[#52525B]">
                    Duration: {course.duration}
                  </p>
                  {course.description && (
                    <p className="mt-2 text-xs text-[#52525B] leading-relaxed line-clamp-3">
                      {course.description}
                    </p>
                  )}
                </div>

                <div className="mt-4 pt-4 border-t border-neutral-100 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#111318] tabular-nums">
                    {count} {count === 1 ? 'Enquiry' : 'Enquiries'}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEditModal(course)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#111318] bg-[#F4F5F7] hover:bg-neutral-200 rounded-lg cursor-pointer"
                    >
                      <Edit2 className="w-3 h-3" /> Edit
                    </button>
                    <button
                      type="button"
                      disabled={deletingId === course.id}
                      onClick={() => handleDelete(course)}
                      aria-label={`Delete ${course.title}`}
                      className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                    >
                      {deletingId === course.id ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Trash2 className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
            onClick={() => setModalOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-neutral-200 overflow-hidden">
            <div className="px-6 py-4 bg-[#111318] text-white flex items-center justify-between">
              <h3 className="text-base font-bold">
                {editingCourse ? 'Edit Course Record' : 'Add Course Record'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg text-neutral-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#111318] mb-1">
                  Course Title *
                </label>
                <input
                  type="text"
                  required
                  maxLength={120}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#111318] mb-1">
                    Category *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={80}
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#111318] mb-1">
                    Duration *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={60}
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#111318] mb-1">Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as ManagedCourseStatus)}
                  className="w-full min-h-[40px] px-3 py-2 text-sm border border-neutral-300 rounded-xl"
                >
                  <option value="active">{ADMISSION_STATUS_LABEL}</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#111318] mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  maxLength={1000}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-xl"
                />
              </div>
              <div className="pt-2 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold bg-neutral-100 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-semibold text-[#08090C] bg-[#FF8A00] hover:bg-[#FFA02E] rounded-xl cursor-pointer"
                >
                  {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  Save Course
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
