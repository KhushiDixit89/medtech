import React from 'react';
import { Modal } from '@/components/common/Modal';
import { Keyboard, ShieldCheck, CalendarClock, Search } from 'lucide-react';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose }) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Clinical Protocols & Shortcuts"
      description="Quick reference for Medtech Omne pharmacy operations and FEFO compliance"
      maxWidth="lg"
    >
      <div className="space-y-5 text-xs text-navy-700">
        <div className="rounded-xl border border-brand-100 bg-brand-50/50 p-4 space-y-2">
          <div className="flex items-center gap-2 font-semibold text-brand-900">
            <CalendarClock className="h-4 w-4 text-brand-600" />
            <span>FEFO (First-Expired, First-Out) Risk Tiers</span>
          </div>
          <ul className="space-y-1.5 text-navy-600 pl-6 list-disc">
            <li>
              <strong className="text-rose-700">Expired (≤ 0 days):</strong> Remove from shelf
              immediately and mark as Quarantined.
            </li>
            <li>
              <strong className="text-amber-700">Critical (1–30 days):</strong> Prioritize
              dispensing, apply clearance discount, or initiate supplier RMA return.
            </li>
            <li>
              <strong className="text-brand-700">Expiring Soon (31–90 days):</strong> Monitor run
              rate before raising purchase orders.
            </li>
            <li>
              <strong className="text-emerald-700">Safe (&gt; 90 days):</strong> Healthy shelf life
              inventory.
            </li>
          </ul>
        </div>

        <div className="rounded-xl border border-navy-200/80 bg-white p-4 space-y-3">
          <div className="flex items-center gap-2 font-semibold text-navy-900">
            <Keyboard className="h-4 w-4 text-navy-600" />
            <span>Keyboard Shortcuts</span>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-navy-600">
                <Search className="h-3.5 w-3.5 text-navy-400" />
                Focus global medicine &amp; batch search
              </span>
              <kbd className="rounded border border-navy-200 bg-surface-subtle px-2 py-0.5 font-mono text-[10px] font-semibold text-navy-700">
                Ctrl / ⌘ + K
              </kbd>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-navy-600">Close active dialog or menu</span>
              <kbd className="rounded border border-navy-200 bg-surface-subtle px-2 py-0.5 font-mono text-[10px] font-semibold text-navy-700">
                Esc
              </kbd>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50/50 p-3 text-emerald-900">
          <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
          <span>
            Inventory edits and batch actions persist in your browser locally until the FastAPI +
            Supabase backend API is linked.
          </span>
        </div>
      </div>
    </Modal>
  );
};
