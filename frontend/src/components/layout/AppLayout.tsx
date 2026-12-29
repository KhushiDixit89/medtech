import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { AddMedicineModal } from '@/components/inventory/AddMedicineModal';

export const AppLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [addMedicineModalOpen, setAddMedicineModalOpen] = useState(false);

  return (
    <div className="flex h-screen w-full overflow-hidden bg-surface-subtle">
      {/* Sidebar Navigation */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header
          onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
          onOpenAddMedicine={() => setAddMedicineModalOpen(true)}
        />

        <main className="flex-1 overflow-y-auto px-4 py-6 sm:px-8 sm:py-8">
          <div className="mx-auto max-w-7xl">
            <Outlet context={{ openAddMedicine: () => setAddMedicineModalOpen(true) }} />
          </div>
        </main>
      </div>

      {/* Global Add Medicine Modal */}
      <AddMedicineModal
        isOpen={addMedicineModalOpen}
        onClose={() => setAddMedicineModalOpen(false)}
      />
    </div>
  );
};

