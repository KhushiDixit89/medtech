import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/common/Card';
import { Input } from '@/components/common/Input';
import { Button } from '@/components/common/Button';
import { Building2, Bell, Database, Save, CheckCircle2, RotateCcw } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const SETTINGS_STORAGE_KEY = 'medtech_omne_clinic_settings';

const defaultSettings = {
  clinicName: 'Apex City Clinic & Dispensary',
  licenseNumber: 'PHA-CA-99214-B',
  contactEmail: 'pharmacy@apexcityclinic.org',
  criticalExpiryDays: '30',
  earlyWarningDays: '90',
  enforceFefo: true,
  enableDailyDigest: true,
  minSafetyStockDefault: '40',
  coldChainMinTemp: '2.0',
  coldChainMaxTemp: '8.0',
};

type ClinicSettings = typeof defaultSettings;

function loadSavedSettings(): ClinicSettings {
  try {
    const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return defaultSettings;
    const parsed = JSON.parse(raw) as Partial<ClinicSettings>;
    return { ...defaultSettings, ...parsed };
  } catch {
    return defaultSettings;
  }
}

export const SettingsPage: React.FC = () => {
  const { isConfigured } = useAuth();
  const [saved, setSaved] = useState(false);
  const [settings, setSettings] = useState<ClinicSettings>(loadSavedSettings);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      window.localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage quota errors in restricted browser contexts
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleResetDefaults = () => {
    setSettings(defaultSettings);
    try {
      window.localStorage.removeItem(SETTINGS_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setSaved(false);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-navy-950">
          Clinic Configuration & Expiry Thresholds
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-navy-500">
          Customize automated FEFO rules, early-warning alert timelines, and clinic pharmacy licensure.
        </p>
      </div>

      {saved && (
        <div className="flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 text-xs text-emerald-900">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
          <span className="font-semibold">Configuration saved successfully.</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        {/* Clinic Info */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-brand-600" />
              <div>
                <CardTitle>Clinic & Facility Identity</CardTitle>
                <CardDescription>Official medical license and dispensary metadata</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Facility Name"
                value={settings.clinicName}
                onChange={(e) => setSettings({ ...settings, clinicName: e.target.value })}
              />
              <Input
                label="Pharmacy Board License #"
                value={settings.licenseNumber}
                onChange={(e) => setSettings({ ...settings, licenseNumber: e.target.value })}
              />
              <Input
                label="Primary Clinical Contact Email"
                type="email"
                value={settings.contactEmail}
                onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
              />
              <Input
                label="Default Safety Stock Threshold (Units)"
                type="number"
                value={settings.minSafetyStockDefault}
                onChange={(e) => setSettings({ ...settings, minSafetyStockDefault: e.target.value })}
              />
            </div>
          </CardContent>
        </Card>

        {/* Expiry Early Warning Sentinel Rules */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4 text-amber-600" />
              <div>
                <CardTitle>Automated Expiry Engine Parameters</CardTitle>
                <CardDescription>Control when alerts are triggered and how FEFO is enforced</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Critical Expiry Threshold (Days)"
                type="number"
                helperText="Batches below this threshold trigger high-priority alerts"
                value={settings.criticalExpiryDays}
                onChange={(e) => setSettings({ ...settings, criticalExpiryDays: e.target.value })}
              />
              <Input
                label="Early Warning Horizon (Days)"
                type="number"
                helperText="Batches entered into FEFO prioritization queue"
                value={settings.earlyWarningDays}
                onChange={(e) => setSettings({ ...settings, earlyWarningDays: e.target.value })}
              />
            </div>

            <div className="pt-2 space-y-3">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.enforceFefo}
                  onChange={(e) => setSettings({ ...settings, enforceFefo: e.target.checked })}
                  className="mt-1 h-4 w-4 rounded border-navy-300 text-brand-600 focus:ring-brand-500"
                />
                <div>
                  <span className="text-xs font-semibold text-navy-900">
                    Enforce Mandatory FEFO (First-Expired, First-Out) Dispensing
                  </span>
                  <p className="text-[11px] text-navy-500">
                    Warns pharmacist if an inward batch with later expiry is selected before earlier expiring stock is depleted.
                  </p>
                </div>
              </label>

              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.enableDailyDigest}
                  onChange={(e) => setSettings({ ...settings, enableDailyDigest: e.target.checked })}
                  className="mt-1 h-4 w-4 rounded border-navy-300 text-brand-600 focus:ring-brand-500"
                />
                <div>
                  <span className="text-xs font-semibold text-navy-900">
                    Daily Expiry & Stock Morning Digest
                  </span>
                  <p className="text-[11px] text-navy-500">
                    Send automated 08:00 AM clinical summary of batches approaching threshold.
                  </p>
                </div>
              </label>
            </div>
          </CardContent>
        </Card>

        {/* Database & Backend Connectivity Card */}
        <Card className="border-brand-200 bg-brand-50/20">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Database className="h-4 w-4 text-brand-600" />
              <div>
                <CardTitle>Supabase PostgreSQL & Backend Connectivity</CardTitle>
                <CardDescription>Prepared for Python FastAPI & Supabase database integration</CardDescription>
              </div>
            </div>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                isConfigured
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-amber-100 text-amber-800'
              }`}
            >
              {isConfigured ? 'Supabase Client Configured' : 'Supabase Env Pending'}
            </span>
          </CardHeader>
          <CardContent className="space-y-2 text-xs text-navy-600">
            <p>
              {isConfigured
                ? 'Supabase Phone OTP authentication is configured via environment variables. Inventory views currently use standalone clinical mock data until the FastAPI backend is connected.'
                : 'Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to frontend/.env to enable real Phone OTP authentication. Inventory views use standalone mock data until the FastAPI backend is connected.'}
            </p>
            <p>
              When ready, the Python FastAPI backend will connect directly to your Supabase PostgreSQL database
              using environment variables (<code className="bg-white px-1.5 py-0.5 rounded border border-brand-200 font-mono text-[11px]">VITE_API_URL</code>).
            </p>
          </CardContent>
        </Card>

        <div className="flex items-center justify-end gap-3">
          <Button
            type="button"
            variant="outline"
            leftIcon={<RotateCcw className="h-4 w-4" />}
            onClick={handleResetDefaults}
          >
            Reset Defaults
          </Button>
          <Button type="submit" variant="primary" leftIcon={<Save className="h-4 w-4" />}>
            Save Settings
          </Button>
        </div>
      </form>
    </div>
  );
};
