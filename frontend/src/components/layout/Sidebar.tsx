import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  CalendarClock,
  Boxes,
  TrendingUp,
  Settings,
  ShieldCheck,
  Building2,
  ChevronRight,
  Sparkles,
  LogOut,
} from 'lucide-react';
import { cn } from '@/utils/cn';
import { useAuth } from '@/context/AuthContext';
import { mockExpiryAlerts, mockMedicines } from '@/data/mockData';

interface SidebarProps {
  isOpen: boolean;
  onClose?: () => void;
}

const totalTrackedBatches = mockMedicines.reduce((sum, med) => sum + med.batches.length, 0);
const criticalBatchCount = mockMedicines.reduce(
  (sum, med) =>
    sum +
    med.batches.filter((batch) => batch.status === 'expired' || batch.status === 'critical').length,
  0
);
const activeAlertCount = mockExpiryAlerts.length;

const navItems = [
  {
    name: 'Dashboard',
    path: '/',
    icon: LayoutDashboard,
    badge: null,
  },
  {
    name: 'Medicine Inventory',
    path: '/inventory',
    icon: Package,
    badge: null,
  },
  {
    name: 'Expiry Risk Tracking',
    path: '/expiry',
    icon: CalendarClock,
    badge: activeAlertCount > 0 ? `${activeAlertCount} alerts` : null,
    badgeVariant: 'warning',
  },
  {
    name: 'Batch Management',
    path: '/batches',
    icon: Boxes,
    badge: null,
  },
  {
    name: 'Analytics & Consumption',
    path: '/analytics',
    icon: TrendingUp,
    badge: null,
  },
  {
    name: 'Settings & Rules',
    path: '/settings',
    icon: Settings,
    badge: null,
  },
];

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const displayPhone = user?.phone
    ? user.phone.startsWith('+')
      ? user.phone
      : `+${user.phone}`
    : 'Verified Staff';

  const handleLogout = async () => {
    await signOut();
    onClose?.();
    navigate('/login', { replace: true });
  };

  return (
    <>
      {/* Mobile / Tablet Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-navy-950/40 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-white border-r border-navy-200/80 transition-transform duration-300 ease-in-out lg:static lg:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Brand & Clinic Header */}
        <div className="flex h-16 items-center gap-3 border-b border-navy-100 px-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white shadow-sm ring-4 ring-brand-50">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="text-base font-bold tracking-tight text-navy-950">Medtech Omne</span>
              <span className="inline-flex items-center rounded-full bg-brand-50 px-1.5 py-0.5 text-[10px] font-semibold text-brand-700">
                PRO
              </span>
            </div>
            <span className="text-xs font-medium text-navy-500">Pharmacy & Clinic System</span>
          </div>
        </div>

        {/* Clinic Branch Selector Card */}
        <div className="p-4">
          <div className="flex items-center justify-between rounded-lg border border-navy-100 bg-surface-subtle p-2.5 transition-colors hover:border-navy-200">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-white border border-navy-200 text-navy-600">
                <Building2 className="h-4 w-4" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-xs font-semibold text-navy-900">Apex City Clinic</span>
                <span className="text-[11px] text-navy-500">Main Pharmacy Dept</span>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 text-navy-400" />
          </div>
        </div>

        {/* Navigation Section */}
        <div className="flex-1 overflow-y-auto px-4 py-2">
          <p className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-navy-400">
            Menu Overview
          </p>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    cn(
                      'group flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150',
                      isActive
                        ? 'bg-brand-50 text-brand-700 shadow-subtle'
                        : 'text-navy-600 hover:bg-surface-subtle hover:text-navy-900'
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <div className="flex items-center gap-3">
                        <Icon
                          className={cn(
                            'h-4 w-4 transition-colors',
                            isActive ? 'text-brand-600' : 'text-navy-400 group-hover:text-navy-600'
                          )}
                        />
                        <span>{item.name}</span>
                      </div>
                      {item.badge && (
                        <span
                          className={cn(
                            'rounded-full px-2 py-0.5 text-[11px] font-semibold',
                            item.badgeVariant === 'warning'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-navy-100 text-navy-700'
                          )}
                        >
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Expiry Early-Warning Engine Status */}
        <div className="p-4 border-t border-navy-100">
          <div className="rounded-xl bg-gradient-to-br from-brand-900 to-navy-900 p-4 text-white shadow-card">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-500/20 text-brand-300">
                <Sparkles className="h-3.5 w-3.5" />
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-200">
                Omne Expiry Engine
              </span>
            </div>
            <p className="mt-2 text-xs text-navy-200 leading-relaxed">
              Monitoring {totalTrackedBatches} batches in real-time. {criticalBatchCount} critical{' '}
              {criticalBatchCount === 1 ? 'batch' : 'batches'} flagged for action.
            </p>
            <div className="mt-3 flex items-center justify-between border-t border-navy-700/60 pt-2 text-[11px] text-navy-300">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Active Monitor
              </span>
              <span>v1.0.4</span>
            </div>
          </div>
        </div>

        {/* Footer Profile & Logout */}
        <div className="border-t border-navy-100 p-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="h-9 w-9 shrink-0 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 font-semibold text-xs border border-brand-200">
                OM
              </div>
              <div className="flex flex-col overflow-hidden">
                <span className="truncate text-xs font-semibold text-navy-900">
                  Pharmacist Session
                </span>
                <span className="truncate text-[11px] text-navy-500">{displayPhone}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              title="Sign out"
              aria-label="Sign out"
              className="rounded-lg p-2 text-navy-500 hover:bg-rose-50 hover:text-rose-600 transition-colors shrink-0"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

