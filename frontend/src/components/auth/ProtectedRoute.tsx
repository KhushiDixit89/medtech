import React from 'react';
import { Navigate, useLocation, Outlet } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { ShieldCheck, Loader2 } from 'lucide-react';

interface ProtectedRouteProps {
  children?: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex h-screen w-full flex-col items-center justify-center bg-surface-subtle">
        <div className="flex flex-col items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-card ring-8 ring-brand-100">
            <ShieldCheck className="h-7 w-7" />
          </div>
          <div className="flex items-center gap-2 text-sm font-semibold text-navy-800">
            <Loader2 className="h-4 w-4 animate-spin text-brand-600" />
            <span>Verifying Clinical Security Session...</span>
          </div>
          <p className="text-xs text-navy-500">Medtech Omne Guard Active</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children ? <>{children}</> : <Outlet />;
};
