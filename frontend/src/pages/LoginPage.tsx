import React, { useEffect, useRef, useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  Smartphone,
  ArrowRight,
  ArrowLeft,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  Lock,
  Activity,
  Clock,
  Boxes,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/common/Button';

type LoginStep = 'phone' | 'otp';

const OTP_LENGTH = 6;
const RESEND_COOLDOWN_SECONDS = 60;

function mapAuthErrorMessage(rawMessage: string, step: LoginStep): string {
  const msg = rawMessage.toLowerCase();

  if (msg.includes('expired')) {
    return 'This OTP has expired. Please request a new 6-digit code and try again.';
  }
  if (
    msg.includes('invalid') &&
    (msg.includes('token') || msg.includes('otp') || msg.includes('code'))
  ) {
    return 'Invalid OTP. Please check the 6-digit code sent to your phone and try again.';
  }
  if (msg.includes('token has expired or is invalid')) {
    return 'The OTP is invalid or has expired. Please double-check the code or request a new one.';
  }
  if (msg.includes('rate limit') || msg.includes('too many') || msg.includes('over_sms_send_rate_limit')) {
    return 'Too many OTP requests. Please wait a moment before requesting another code.';
  }
  if (msg.includes('sms') && (msg.includes('provider') || msg.includes('unsupported') || msg.includes('not enabled'))) {
    return 'SMS OTP provider is not enabled or configured in Supabase. Please configure Twilio/MessageBird/Vonage under Authentication > Providers > Phone.';
  }
  if (msg.includes('phone') && msg.includes('disabled')) {
    return 'Phone authentication is disabled in your Supabase project settings.';
  }
  if (msg.includes('not configured') || msg.includes('frontend/.env')) {
    return rawMessage;
  }

  return step === 'otp'
    ? rawMessage || 'Could not verify the OTP. Please check the code and try again.'
    : rawMessage || 'Could not send OTP. Please verify the mobile number and try again.';
}

export const LoginPage: React.FC = () => {
  const { user, loading, isConfigured, sendOtp, verifyOtp } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const fromPath =
    (location.state as { from?: { pathname?: string } } | null)?.from?.pathname || '/';

  const [step, setStep] = useState<LoginStep>('phone');
  const [phoneDigits, setPhoneDigits] = useState('');
  const [otpDigits, setOtpDigits] = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);

  const otpRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setInterval(() => {
      setCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldown]);

  useEffect(() => {
    if (step === 'otp') {
      otpRefs.current[0]?.focus();
    }
  }, [step]);

  if (!loading && user) {
    return <Navigate to={fromPath === '/login' ? '/' : fromPath} replace />;
  }

  const fullPhoneNumber = `+91${phoneDigits}`;
  const isValidIndianMobile = /^[6-9]\d{9}$/.test(phoneDigits);
  const otpValue = otpDigits.join('');

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleaned = e.target.value.replace(/\D/g, '').slice(0, 10);
    setPhoneDigits(cleaned);
    if (errorMessage) setErrorMessage(null);
  };

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setInfoMessage(null);

    if (!isValidIndianMobile) {
      setErrorMessage('Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.');
      return;
    }

    setIsSubmitting(true);
    const { error } = await sendOtp(fullPhoneNumber);
    setIsSubmitting(false);

    if (error) {
      setErrorMessage(mapAuthErrorMessage(error.message, 'phone'));
      return;
    }

    setOtpDigits(Array(OTP_LENGTH).fill(''));
    setStep('otp');
    setCooldown(RESEND_COOLDOWN_SECONDS);
    setInfoMessage(`A 6-digit verification code has been sent to +91 ${phoneDigits}.`);
  };

  const handleOtpInputChange = (index: number, value: string) => {
    const digitsOnly = value.replace(/\D/g, '');
    if (errorMessage) setErrorMessage(null);

    if (!digitsOnly) {
      const next = [...otpDigits];
      next[index] = '';
      setOtpDigits(next);
      return;
    }

    // Handle paste or autofill into any cell
    if (digitsOnly.length > 1) {
      const next = [...otpDigits];
      const chars = digitsOnly.slice(0, OTP_LENGTH).split('');
      chars.forEach((char, offset) => {
        if (index + offset < OTP_LENGTH) {
          next[index + offset] = char;
        }
      });
      setOtpDigits(next);
      const focusIdx = Math.min(index + chars.length, OTP_LENGTH - 1);
      otpRefs.current[focusIdx]?.focus();
      return;
    }

    const next = [...otpDigits];
    next[index] = digitsOnly[0];
    setOtpDigits(next);

    if (index < OTP_LENGTH - 1) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
    if (e.key === 'ArrowLeft' && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
    if (e.key === 'ArrowRight' && index < OTP_LENGTH - 1) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, OTP_LENGTH);
    if (!pasted) return;
    const next = Array(OTP_LENGTH).fill('');
    pasted.split('').forEach((char, idx) => {
      next[idx] = char;
    });
    setOtpDigits(next);
    if (errorMessage) setErrorMessage(null);
    const focusIdx = Math.min(pasted.length, OTP_LENGTH - 1);
    otpRefs.current[focusIdx]?.focus();
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setInfoMessage(null);

    if (otpValue.length !== OTP_LENGTH) {
      setErrorMessage('Please enter the complete 6-digit OTP code.');
      return;
    }

    setIsSubmitting(true);
    const { error } = await verifyOtp(fullPhoneNumber, otpValue);
    setIsSubmitting(false);

    if (error) {
      setErrorMessage(mapAuthErrorMessage(error.message, 'otp'));
      return;
    }

    navigate(fromPath === '/login' ? '/' : fromPath, { replace: true });
  };

  const handleResendOtp = async () => {
    if (cooldown > 0 || isResending) return;

    setErrorMessage(null);
    setInfoMessage(null);
    setIsResending(true);
    const { error } = await sendOtp(fullPhoneNumber);
    setIsResending(false);

    if (error) {
      setErrorMessage(mapAuthErrorMessage(error.message, 'phone'));
      return;
    }

    setOtpDigits(Array(OTP_LENGTH).fill(''));
    setCooldown(RESEND_COOLDOWN_SECONDS);
    setInfoMessage(`A new 6-digit OTP has been sent to +91 ${phoneDigits}.`);
    otpRefs.current[0]?.focus();
  };

  const handleChangePhone = () => {
    setStep('phone');
    setOtpDigits(Array(OTP_LENGTH).fill(''));
    setErrorMessage(null);
    setInfoMessage(null);
  };

  return (
    <div className="flex min-h-screen w-full bg-surface-subtle">
      {/* Left Brand / Clinical Value Panel (Desktop) */}
      <div className="hidden lg:flex lg:w-[46%] flex-col justify-between bg-gradient-to-br from-brand-900 via-brand-800 to-navy-950 p-10 text-white relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-brand-400/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 -left-20 h-96 w-96 rounded-full bg-brand-500/15 blur-3xl" />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm border border-white/20 shadow-sm">
            <ShieldCheck className="h-6 w-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold tracking-tight">Medtech Omne</span>
              <span className="rounded-full bg-brand-400/20 px-2 py-0.5 text-[10px] font-semibold text-brand-100 border border-brand-300/30">
                PRO
              </span>
            </div>
            <p className="text-xs text-brand-200">Pharmacy &amp; Clinic Inventory Intelligence</p>
          </div>
        </div>

        {/* Center Message */}
        <div className="relative z-10 space-y-6 my-auto">
          <h1 className="text-3xl font-bold tracking-tight leading-tight">
            Secure Access to Your Pharmacy Command Center
          </h1>
          <p className="text-sm text-navy-200 leading-relaxed max-w-md">
            Protect patient dispensing records, batch expiry schedules, and clinic inventory with
            verified phone-based authentication powered by Supabase Auth.
          </p>

          <div className="grid gap-3 pt-2">
            <div className="flex items-start gap-3 rounded-xl bg-white/5 border border-white/10 p-3.5 backdrop-blur-sm">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-500/25 text-brand-200">
                <Clock className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-white">Real-Time FEFO Expiry Tracking</p>
                <p className="text-[11px] text-navy-300 mt-0.5">
                  Early warnings for expiring and expired medicine batches.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl bg-white/5 border border-white/10 p-3.5 backdrop-blur-sm">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300">
                <Boxes className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-white">Batch-Level Traceability</p>
                <p className="text-[11px] text-navy-300 mt-0.5">
                  Track lot numbers, suppliers, stock levels, and storage conditions.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl bg-white/5 border border-white/10 p-3.5 backdrop-blur-sm">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-400/20 text-brand-200">
                <Activity className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-white">Verified SMS OTP Security</p>
                <p className="text-[11px] text-navy-300 mt-0.5">
                  One-time password authentication with persistent encrypted sessions.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 flex items-center justify-between text-[11px] text-navy-300 border-t border-white/10 pt-4">
          <span>Medtech Omne Healthcare SaaS</span>
          <span className="flex items-center gap-1.5">
            <Lock className="h-3.5 w-3.5 text-emerald-400" />
            Protected Session
          </span>
        </div>
      </div>

      {/* Right Authentication Form Area */}
      <div className="flex flex-1 flex-col items-center justify-center px-4 py-10 sm:px-8">
        <div className="w-full max-w-md space-y-6">
          {/* Mobile Brand Header */}
          <div className="flex lg:hidden items-center justify-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white shadow-sm ring-4 ring-brand-50">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-lg font-bold tracking-tight text-navy-950">Medtech Omne</span>
                <span className="rounded-full bg-brand-50 px-1.5 py-0.5 text-[10px] font-semibold text-brand-700">
                  PRO
                </span>
              </div>
              <p className="text-xs text-navy-500">Pharmacy &amp; Clinic System</p>
            </div>
          </div>

          {/* Auth Card */}
          <div className="rounded-2xl border border-navy-200/80 bg-white p-6 sm:p-8 shadow-card">
            {/* Step Header */}
            <div className="mb-6">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-semibold text-brand-700 border border-brand-100 mb-3">
                {step === 'phone' ? (
                  <>
                    <Smartphone className="h-3.5 w-3.5" />
                    <span>Phone Verification</span>
                  </>
                ) : (
                  <>
                    <Lock className="h-3.5 w-3.5" />
                    <span>Enter 6-Digit OTP</span>
                  </>
                )}
              </div>

              <h2 className="text-xl font-bold tracking-tight text-navy-950">
                {step === 'phone' ? 'Sign in to your account' : 'Verify your mobile number'}
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-navy-500">
                {step === 'phone'
                  ? 'Enter your registered Indian mobile number (+91) to receive a one-time password.'
                  : `Enter the 6-digit OTP sent via SMS to +91 ${phoneDigits}.`}
              </p>
            </div>

            {/* Supabase Config Warning */}
            {!isConfigured && (
              <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
                <AlertCircle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Supabase Not Configured</p>
                  <p className="mt-0.5 text-amber-800/90 leading-relaxed">
                    Add your <code className="font-mono bg-amber-100/80 px-1 rounded">VITE_SUPABASE_URL</code> and{' '}
                    <code className="font-mono bg-amber-100/80 px-1 rounded">VITE_SUPABASE_ANON_KEY</code> to{' '}
                    <code className="font-mono bg-amber-100/80 px-1 rounded">frontend/.env</code> to send real SMS OTPs.
                  </p>
                </div>
              </div>
            )}

            {/* Error Alert */}
            {errorMessage && (
              <div
                role="alert"
                className="mb-5 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-xs text-rose-800"
              >
                <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Info / Success Alert */}
            {infoMessage && !errorMessage && (
              <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-800">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{infoMessage}</span>
              </div>
            )}

            {step === 'phone' ? (
              <form onSubmit={handleSendOtp} className="space-y-5">
                <div>
                  <label
                    htmlFor="indian-mobile"
                    className="block text-xs font-semibold text-navy-700 mb-1.5"
                  >
                    Mobile Number
                  </label>
                  <div className="flex rounded-lg border border-navy-200 bg-white shadow-subtle focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-500/20 transition-all overflow-hidden">
                    <div className="flex items-center gap-1.5 border-r border-navy-200 bg-surface-subtle px-3.5 text-sm font-semibold text-navy-800 select-none">
                      <span className="text-xs font-bold text-brand-700 bg-brand-50 border border-brand-200 rounded px-1.5 py-0.5">
                        IN
                      </span>
                      <span>+91</span>
                    </div>
                    <input
                      id="indian-mobile"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      maxLength={10}
                      placeholder="9876543210"
                      value={phoneDigits}
                      onChange={handlePhoneChange}
                      className="block w-full bg-white py-2.5 px-3.5 text-sm font-medium tracking-wide text-navy-950 placeholder:text-navy-400 focus:outline-none"
                      required
                    />
                  </div>
                  <p className="mt-1.5 text-[11px] text-navy-500">
                    Enter your 10-digit Indian mobile number without spaces or leading zero.
                  </p>
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  isLoading={isSubmitting}
                  disabled={!isValidIndianMobile || isSubmitting}
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                  className="w-full"
                >
                  Send OTP
                </Button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-navy-700 mb-2">
                    6-Digit Verification Code
                  </label>
                  <div className="flex items-center justify-between gap-2">
                    {otpDigits.map((digit, index) => (
                      <input
                        key={index}
                        ref={(el) => {
                          otpRefs.current[index] = el;
                        }}
                        type="text"
                        inputMode="numeric"
                        autoComplete={index === 0 ? 'one-time-code' : 'off'}
                        maxLength={OTP_LENGTH}
                        value={digit}
                        onChange={(e) => handleOtpInputChange(index, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(index, e)}
                        onPaste={handleOtpPaste}
                        aria-label={`OTP digit ${index + 1}`}
                        className="h-12 w-full rounded-lg border border-navy-200 bg-surface-subtle text-center text-lg font-bold text-navy-950 shadow-subtle transition-all focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                      />
                    ))}
                  </div>
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  isLoading={isSubmitting}
                  disabled={otpValue.length !== OTP_LENGTH || isSubmitting}
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                  className="w-full"
                >
                  Verify &amp; Continue
                </Button>

                {/* Resend & Change Number Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-navy-100 text-xs">
                  <button
                    type="button"
                    onClick={handleChangePhone}
                    className="inline-flex items-center gap-1.5 font-medium text-navy-600 hover:text-navy-900 transition-colors"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Change number
                  </button>

                  {cooldown > 0 ? (
                    <span className="text-navy-500 font-medium">
                      Resend OTP in <span className="font-semibold text-navy-800">{cooldown}s</span>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={handleResendOtp}
                      disabled={isResending}
                      className="inline-flex items-center gap-1.5 font-semibold text-brand-600 hover:text-brand-700 disabled:opacity-50 transition-colors"
                    >
                      <RefreshCw className={`h-3.5 w-3.5 ${isResending ? 'animate-spin' : ''}`} />
                      {isResending ? 'Sending...' : 'Resend OTP'}
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>

          <p className="text-center text-[11px] text-navy-500">
            By continuing, you verify that you are an authorized pharmacist or clinic administrator.
          </p>
        </div>
      </div>
    </div>
  );
};
