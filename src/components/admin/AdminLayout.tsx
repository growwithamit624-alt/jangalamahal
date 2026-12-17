import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  ExternalLink,
  Inbox,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Menu,
  Plus,
  Settings,
  Users,
  X,
} from 'lucide-react';
import type { AdminSectionId } from '../../types/admin';
import { siteConfig } from '../../data/siteConfig';

interface AdminLayoutProps {
  activeSection: AdminSectionId;
  onSelectSection: (section: AdminSectionId) => void;
  onLogout: () => void;
  onOpenNewEnquiry: () => void;
  adminEmail: string;
  isBootstrapOwner: boolean;
  counts: {
    newEnquiries: number;
    followUps: number;
    admissions: number;
  };
  children: React.ReactNode;
}

interface NavItemConfig {
  id: AdminSectionId;
  label: string;
  icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
  badge?: number;
}

const SECTION_META: Record<AdminSectionId, { title: string; subtitle: string }> = {
  dashboard: {
    title: 'Dashboard Overview',
    subtitle: 'Real-time admissions overview, recent student enquiries, and follow-up schedule.',
  },
  'all-enquiries': {
    title: 'All Enquiries',
    subtitle: 'Search, filter, assign staff, update status, and export student enquiries.',
  },
  'new-enquiries': {
    title: 'New Enquiries',
    subtitle: 'Fresh incoming enquiries awaiting initial contact from the JDA team.',
  },
  'follow-ups': {
    title: 'Follow-ups',
    subtitle: 'Enquiries marked Follow-up Required, Interested, or carrying a scheduled follow-up date.',
  },
  admissions: {
    title: 'Confirmed Admissions',
    subtitle: 'Students whose admissions have been confirmed across JDA programs.',
  },
  courses: {
    title: 'Course Management',
    subtitle: 'Manage active, upcoming, and archived program records for enquiry tracking.',
  },
  staff: {
    title: 'Staff & Admin Access',
    subtitle: 'Manage academic counsellors for assignment and authorized portal administrators.',
  },
  reports: {
    title: 'Reports & Analytics',
    subtitle: 'Course conversion metrics, enquiry sources, district reach, and CSV data export.',
  },
  settings: {
    title: 'Portal Settings',
    subtitle: 'Administrator session details, Firestore security verification, and quick links.',
  },
};

export function AdminLayout({
  activeSection,
  onSelectSection,
  onLogout,
  onOpenNewEnquiry,
  adminEmail,
  isBootstrapOwner,
  counts,
  children,
}: AdminLayoutProps) {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const navItems: NavItemConfig[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'all-enquiries', label: 'All Enquiries', icon: ListChecks },
    {
      id: 'new-enquiries',
      label: 'New Enquiries',
      icon: Inbox,
      badge: counts.newEnquiries > 0 ? counts.newEnquiries : undefined,
    },
    {
      id: 'follow-ups',
      label: 'Follow-ups',
      icon: CalendarClock,
      badge: counts.followUps > 0 ? counts.followUps : undefined,
    },
    {
      id: 'admissions',
      label: 'Admissions',
      icon: CheckCircle2,
      badge: counts.admissions > 0 ? counts.admissions : undefined,
    },
    { id: 'courses', label: 'Course Management', icon: BookOpen },
    { id: 'staff', label: 'Staff Management', icon: Users },
    { id: 'reports', label: 'Reports & Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const handleSelect = (id: AdminSectionId) => {
    onSelectSection(id);
    setMobileDrawerOpen(false);
  };

  const currentMeta = SECTION_META[activeSection];

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#111318] text-white">
      {/* Sidebar Header */}
      <div className="px-5 py-5 border-b border-white/10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-3 min-w-0">
          <img
            src={siteConfig.logoUrl}
            alt="JDA Logo"
            className="h-9 w-9 object-contain shrink-0"
          />
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FF8A00]">
              JDA CRM
            </p>
            <p className="text-sm font-bold text-white truncate">Admin Dashboard</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMobileDrawerOpen(false)}
          aria-label="Close navigation menu"
          className="lg:hidden p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Sidebar Nav Links (Items 1-9) */}
      <nav aria-label="Admin sidebar navigation" className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              className={`w-full flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#FF8A00] text-[#08090C] font-semibold shadow-[0_6px_18px_rgba(255,138,0,0.22)]'
                  : 'text-[#B4B6BE] hover:text-white hover:bg-white/[0.06]'
              }`}
            >
              <span className="flex items-center gap-3 min-w-0">
                <Icon
                  className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#08090C]' : 'text-[#FF8A00]'}`}
                  aria-hidden={true}
                />
                <span className="truncate">{item.label}</span>
              </span>
              {item.badge !== undefined && (
                <span
                  className={`px-2 py-0.5 text-[11px] font-bold rounded-md tabular-nums ${
                    isActive
                      ? 'bg-[#08090C]/15 text-[#08090C]'
                      : 'bg-white/10 text-white'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Sidebar Footer: Account Info & Item 10 Logout */}
      <div className="p-3 border-t border-white/10 space-y-2">
        <div className="px-3 py-2 rounded-xl bg-white/[0.04] border border-white/8">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#FF8A00]">
            {isBootstrapOwner ? 'Primary Administrator' : 'Verified Admin'}
          </p>
          <p className="text-xs text-white/90 truncate mt-0.5" title={adminEmail}>
            {adminEmail}
          </p>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-rose-300 hover:text-rose-200 hover:bg-rose-500/10 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F4F5F7] text-[#111318] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen border-r border-neutral-200">
        {sidebarContent}
      </aside>

      {/* Mobile Slide-Over Sidebar */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-[2px]"
            onClick={() => setMobileDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative w-72 max-w-[85vw] h-full z-10 shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Header */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-neutral-200 px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(true)}
                aria-label="Open navigation menu"
                className="lg:hidden p-2 -ml-1 rounded-xl border border-neutral-200 bg-white text-[#111318] hover:bg-neutral-50 cursor-pointer"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="min-w-0">
                <h1 className="text-lg sm:text-xl font-bold text-[#111318] tracking-tight truncate">
                  {currentMeta.title}
                </h1>
                <p className="hidden sm:block text-xs text-[#52525B] truncate">
                  {currentMeta.subtitle}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onOpenNewEnquiry}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#08090C] bg-[#FF8A00] hover:bg-[#FFA02E] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Add Enquiry</span>
              </button>

              <Link
                to="/"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#52525B] hover:text-[#111318] bg-[#F4F5F7] hover:bg-neutral-200/70 border border-neutral-200 rounded-xl transition-colors whitespace-nowrap"
              >
                <span>View Site</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </header>

        {/* Workspace Canvas */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
