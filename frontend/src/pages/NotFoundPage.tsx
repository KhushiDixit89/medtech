import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/common/Button';
import { ShieldAlert, Home, ArrowLeft, Package, CalendarClock, Boxes } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-6">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 mb-4 ring-8 ring-brand-50/50">
        <ShieldAlert className="h-8 w-8" />
      </div>
      <h1 className="text-3xl font-bold tracking-tight text-navy-950">404 - Page Not Found</h1>
      <p className="mt-2 text-sm text-navy-500 max-w-sm">
        The clinical inventory page or resource you are attempting to access does not exist or has been relocated.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Button
          variant="outline"
          leftIcon={<ArrowLeft className="h-4 w-4" />}
          onClick={() => navigate(-1)}
        >
          Go Back
        </Button>
        <Link to="/">
          <Button variant="primary" leftIcon={<Home className="h-4 w-4" />}>
            Back to Dashboard
          </Button>
        </Link>
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs text-navy-500">
        <Link to="/inventory" className="inline-flex items-center gap-1.5 hover:text-brand-600 font-medium">
          <Package className="h-3.5 w-3.5" /> Inventory
        </Link>
        <Link to="/expiry" className="inline-flex items-center gap-1.5 hover:text-brand-600 font-medium">
          <CalendarClock className="h-3.5 w-3.5" /> Expiry Alerts
        </Link>
        <Link to="/batches" className="inline-flex items-center gap-1.5 hover:text-brand-600 font-medium">
          <Boxes className="h-3.5 w-3.5" /> Batches
        </Link>
      </div>
    </div>
  );
};
