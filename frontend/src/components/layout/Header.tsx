import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Menu,
  Search,
  Bell,
  Plus,
  Activity,
  HelpCircle,
  LogOut,
  AlertTriangle,
  ArrowRight,
} from 'lucide-react';
import { Button } from '@/components/common/Button';
import { useAuth } from '@/context/AuthContext';
import { useInventory } from '@/context/InventoryContext';
import { formatRelativeDays } from '@/utils/formatters';
import { HelpModal } from './HelpModal';

interface HeaderProps {
  onToggleSidebar: () => void;
  onOpenAddMedicine: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onToggleSidebar, onOpenAddMedicine }) => {
  const { signOut } = useAuth();
  const { medicines } = useInventory();
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState('');
  const [alertsOpen, setAlertsOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const alertsContainerRef = useRef<HTMLDivElement>(null);

  const urgentBatches = useMemo(() => {
    return medicines
      .flatMap((med) => med.batches.map((batch) => ({ med, batch })))
      .filter(({ batch }) => batch.daysUntilExpiry <= 30)
      .sort((a, b) => a.batch.daysUntilExpiry - b.batch.daysUntilExpiry)
      .slice(0, 5);
  }, [medicines]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === 'Escape') {
        setAlertsOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (
        alertsContainerRef.current &&
        !alertsContainerRef.current.contains(e.target as Node)
      ) {
        setAlertsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchValue.trim();
    navigate(trimmed ? `/inventory?q=${encodeURIComponent(trimmed)}` : '/inventory');
  };

  const handleLogout = async () => {
    await signOut();
    navigate('/login', { replace: true });
  };

  return (
    <>
      <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-navy-200/80 bg-white/95 px-4 sm:px-6 backdrop-blur-md">
        {/* Left: Mobile Toggle & Search */}
        <div className="flex items-center gap-3 sm:gap-4 flex-1 max-w-xl">
          <button
            type="button"
            onClick={onToggleSidebar}
            className="rounded-lg p-2 text-navy-600 hover:bg-navy-50 hover:text-navy-900 lg:hidden"
            aria-label="Open sidebar"
          >
            <Menu className="h-5 w-5" />
          </button>

          <form onSubmit={handleSearchSubmit} className="relative w-full">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-navy-400">
              <Search className="h-4 w-4" />
            </div>
            <input
              ref={searchInputRef}
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Search medicine, batch #, NDC/SKU, or active salt..."
              className="w-full rounded-lg border border-navy-200 bg-surface-subtle py-1.5 pl-9 pr-12 text-xs sm:text-sm text-navy-900 placeholder:text-navy-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20 transition-all"
            />
            <kbd className="hidden sm:inline-block pointer-events-none absolute right-2.5 top-2 text-[10px] font-semibold text-navy-400 bg-white px-1.5 py-0.5 border border-navy-200 rounded">
              ⌘K
            </kbd>
          </form>
        </div>

        {/* Right: Operational Status, Quick Actions & Notifications */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* System Health Pill */}
          <div className="hidden md:flex items-center gap-2 rounded-full border border-navy-200/80 bg-surface-subtle px-3 py-1 text-xs text-navy-600">
            <Activity className="h-3.5 w-3.5 text-emerald-500" />
            <span className="font-medium text-navy-700">Inventory Sync</span>
            <span className="text-[10px] text-navy-400">• Up to date</span>
          </div>

          {/* Support Help Icon */}
          <button
            type="button"
            onClick={() => setHelpOpen(true)}
            className="hidden sm:flex rounded-lg p-2 text-navy-500 hover:bg-navy-50 hover:text-navy-700 transition-colors"
            title="Clinical Protocols & Shortcuts"
            aria-label="Clinical Protocols & Shortcuts"
          >
            <HelpCircle className="h-5 w-5" />
          </button>

          {/* Notifications Dropdown */}
          <div ref={alertsContainerRef} className="relative">
            <button
              type="button"
              onClick={() => setAlertsOpen((prev) => !prev)}
              className="relative rounded-lg p-2 text-navy-600 hover:bg-navy-50 hover:text-navy-900 transition-colors"
              title="Expiry & Stock Alerts"
              aria-label="Expiry & Stock Alerts"
              aria-expanded={alertsOpen}
            >
              <Bell className="h-5 w-5" />
              {urgentBatches.length > 0 && (
                <span className="absolute right-1.5 top-1.5 flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-rose-500" />
                </span>
              )}
            </button>

            {alertsOpen && (
              <div className="absolute right-0 mt-2 w-80 rounded-xl border border-navy-200 bg-white shadow-dropdown z-50 overflow-hidden">
                <div className="flex items-center justify-between border-b border-navy-100 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-amber-600" />
                    <span className="text-xs font-bold text-navy-900">Urgent Expiry Alerts</span>
                  </div>
                  <span className="rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-bold text-rose-700 border border-rose-200">
                    {urgentBatches.length} flagged
                  </span>
                </div>

                {urgentBatches.length === 0 ? (
                  <div className="px-4 py-6 text-center text-xs text-navy-500">
                    No expired or critical batches right now.
                  </div>
                ) : (
                  <div className="divide-y divide-navy-100 max-h-72 overflow-y-auto">
                    {urgentBatches.map(({ med, batch }) => (
                      <Link
                        key={batch.id}
                        to="/expiry"
                        onClick={() => setAlertsOpen(false)}
                        className="flex items-start justify-between gap-3 px-4 py-3 hover:bg-surface-subtle transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-navy-900">{med.name}</p>
                          <p className="text-[11px] text-navy-500">
                            Lot {batch.batchNumber} • {batch.quantity} units
                          </p>
                        </div>
                        <span
                          className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold ${
                            batch.daysUntilExpiry <= 0
                              ? 'bg-rose-100 text-rose-700'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {formatRelativeDays(batch.daysUntilExpiry)}
                        </span>
                      </Link>
                    ))}
                  </div>
                )}

                <div className="border-t border-navy-100 bg-surface-subtle px-4 py-2.5">
                  <Link
                    to="/expiry"
                    onClick={() => setAlertsOpen(false)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-700"
                  >
                    Open Expiry Action Hub
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Mobile Add Medicine Icon Button */}
          <button
            type="button"
            onClick={onOpenAddMedicine}
            className="inline-flex sm:hidden rounded-lg bg-brand-600 p-2 text-white hover:bg-brand-700 transition-colors"
            title="Add Medicine"
            aria-label="Add Medicine"
          >
            <Plus className="h-4 w-4" />
          </button>

          {/* Desktop Add Medicine CTA */}
          <Button
            variant="primary"
            size="sm"
            onClick={onOpenAddMedicine}
            leftIcon={<Plus className="h-4 w-4" />}
            className="hidden sm:inline-flex"
          >
            Add Medicine
          </Button>

          {/* Logout Button */}
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-lg p-2 text-navy-500 hover:bg-rose-50 hover:text-rose-600 transition-colors"
            title="Logout"
            aria-label="Logout"
          >
            <LogOut className="h-5 w-5" />
          </button>
        </div>
      </header>

      <HelpModal isOpen={helpOpen} onClose={() => setHelpOpen(false)} />
    </>
  );
};
