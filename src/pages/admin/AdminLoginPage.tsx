import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  ArrowLeft,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Logo } from '../../components/Logo';
import { supabase } from '../../lib/supabase';
import { soundFx } from '../../utils/audio';

interface Props {
  navigate: (path: string) => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export const AdminLoginPage: React.FC<Props> = ({ navigate }) => {
  const { user, loading: authLoading, signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Forgot password modal state
  const [forgotPasswordOpen, setForgotPasswordOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetSubmitting, setResetSubmitting] = useState(false);
  const [resetSuccessMessage, setResetSuccessMessage] = useState<string | null>(null);
  const [resetErrorMessage, setResetErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && user) {
      navigate('/admin/dashboard');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    const savedEmail = localStorage.getItem('wal_admin_saved_email');
    if (savedEmail) {
      setEmail(savedEmail);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!email.trim() || !password) {
      setErrorMessage('Please enter both your administrator email and password.');
      return;
    }

    if (rememberMe) {
      localStorage.setItem('wal_admin_saved_email', email.trim());
    } else {
      localStorage.removeItem('wal_admin_saved_email');
    }

    soundFx.playClick();
    setSubmitting(true);
    const res = await signIn(email, password);
    setSubmitting(false);

    if (res.success) {
      navigate('/admin/dashboard');
    } else {
      setErrorMessage(res.error || 'Unable to sign in. Please check your email and password.');
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setResetErrorMessage(null);
    setResetSuccessMessage(null);

    if (!resetEmail.trim()) {
      setResetErrorMessage('Please enter your administrator email address.');
      return;
    }

    soundFx.playClick();
    setResetSubmitting(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(resetEmail.trim(), {
        redirectTo: `${window.location.origin}/admin`,
      });

      if (error) {
        setResetErrorMessage(error.message || 'Failed to send recovery instructions.');
      } else {
        setResetSuccessMessage('Password recovery instructions have been sent to your email.');
      }
    } catch (err: any) {
      setResetErrorMessage(err?.message || 'An unexpected error occurred. Please try again.');
    } finally {
      setResetSubmitting(false);
    }
  };

  return (
    <div className="admin-shell min-h-screen bg-black text-slate-100 flex flex-col justify-between selection:bg-[#ff6a00] selection:text-black relative overflow-hidden">
      {/* Subtle architectural hairline glow */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -top-40 right-[-120px] w-[640px] h-[640px] rounded-full bg-[#ff6a00]/[0.045] blur-[160px]" />
      </div>

      {/* Top minimal rail */}
      <header className="relative z-10 h-16 px-6 sm:px-10 lg:px-14 border-b border-white/[0.08] flex items-center justify-between">
        <button
          type="button"
          onClick={() => {
            soundFx.playNav();
            navigate('/');
          }}
          className="admin-underline-btn inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-slate-400 hover:text-white transition-colors cursor-pointer py-1"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Return to Public Site</span>
        </button>

        <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-slate-500 hidden sm:inline">
          Executive Operations Control
        </span>
      </header>

      {/* Main Editorial Split */}
      <main className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-12 max-w-[1440px] w-full mx-auto">
        {/* Left brand statement */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="hidden lg:flex lg:col-span-7 flex-col justify-between px-14 py-16 border-r border-white/[0.08]"
        >
          <div className="space-y-8 max-w-xl">
            <Logo size="md" onClick={() => navigate('/')} />

            <div className="space-y-5 pt-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#ff6a00]">
                WAL GROUPS · Internal Portal
              </p>
              <h1 className="text-5xl xl:text-6xl font-light tracking-[-0.035em] leading-[1.03] text-white">
                Command every fleet, client, and launch from one desk.
              </h1>
              <p className="text-sm text-slate-400 leading-relaxed max-w-md pt-2">
                Unified access for bookings, leads, website project requests, support threads,
                candidate applications, and live site analytics.
              </p>
            </div>
          </div>

          {/* Minimal hairline index strip */}
          <div className="grid grid-cols-3 border-t border-white/[0.08] pt-7 gap-8 max-w-xl">
            {[
              { num: '01', label: 'Operations', value: 'DSP & Fleet' },
              { num: '02', label: 'Security', value: 'JWT & RLS' },
              { num: '03', label: 'Access', value: 'Executive' },
            ].map((item) => (
              <div key={item.num} className="space-y-1.5">
                <div className="font-mono text-[10px] tracking-[0.22em] text-[#ff6a00] tabular-nums">
                  {item.num}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                  {item.label}
                </div>
                <div className="text-sm font-light text-white">{item.value}</div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Right authentication form */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
          className="lg:col-span-5 flex flex-col justify-center px-6 sm:px-12 lg:px-14 py-14"
        >
          <div className="w-full max-w-sm mx-auto lg:mx-0 space-y-8">
            {/* Mobile brand logo */}
            <div className="lg:hidden">
              <Logo size="md" onClick={() => navigate('/')} />
            </div>

            <div className="space-y-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#ff6a00]">
                Secure Admin Access
              </p>
              <h2 className="text-3xl font-light tracking-[-0.03em] text-white">
                Administrator Sign In
              </h2>
              <p className="text-xs text-slate-400">
                Enter your authorized credentials to continue.
              </p>
            </div>

            {/* Error alert */}
            <AnimatePresence>
              {errorMessage && (
                <motion.div
                  initial={{ opacity: 0, y: -4, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: 'auto' }}
                  exit={{ opacity: 0, y: -4, height: 0 }}
                  className="overflow-hidden border-y border-red-500/30 py-3 flex items-start gap-2.5 text-xs text-red-300"
                >
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <p>{errorMessage}</p>
                    <p className="text-[11px] text-red-400/75 mt-0.5">
                      Ensure your email and password match your authorized account.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-7">
              {/* Email */}
              <div className="space-y-2">
                <label className="block font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@walgroups.com"
                  autoComplete="email"
                  className="w-full bg-transparent border-b border-white/[0.18] focus:border-[#ff6a00] py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none transition-colors"
                />
              </div>

              {/* Password */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label className="block font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setResetEmail(email);
                      setResetSuccessMessage(null);
                      setResetErrorMessage(null);
                      setForgotPasswordOpen(true);
                    }}
                    className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#ff6a00] hover:text-white transition-colors cursor-pointer"
                  >
                    Forgot Password
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    autoComplete="current-password"
                    className="w-full bg-transparent border-b border-white/[0.18] focus:border-[#ff6a00] py-2.5 pr-9 text-sm text-white placeholder-slate-600 focus:outline-none transition-colors font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex items-center text-slate-500 hover:text-white cursor-pointer transition-colors"
                    title={showPassword ? 'Hide password' : 'Show password'}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    tabIndex={-1}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Remember me */}
              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-3.5 h-3.5 border-white/25 bg-black text-[#ff6a00] focus:ring-[#ff6a00] cursor-pointer accent-[#ff6a00]"
                />
                <span className="text-xs text-slate-400">Remember this device</span>
              </label>

              {/* Submit */}
              <button
                type="submit"
                disabled={submitting || authLoading}
                className="w-full py-3.5 px-5 bg-[#ff6a00] hover:bg-[#ff7f24] text-black font-mono text-[11px] font-medium uppercase tracking-[0.24em] flex items-center justify-center gap-2 transition-colors active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {submitting ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    <span>Signing In</span>
                  </>
                ) : (
                  <>
                    <span>Sign In</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>

            <div className="pt-6 border-t border-white/[0.08] flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
              <span>Authorized Personnel Only</span>
              <span>TLS 256-Bit</span>
            </div>
          </div>
        </motion.section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 h-14 px-6 sm:px-10 lg:px-14 border-t border-white/[0.08] flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
        <span>&copy; {new Date().getFullYear()} The Wal Group Inc.</span>
        <span className="hidden sm:inline">Operational Administration Portal</span>
      </footer>

      {/* Forgot Password Modal */}
      <AnimatePresence>
        {forgotPasswordOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.25, ease: EASE }}
              className="w-full max-w-md bg-[#060606] border border-white/[0.12] p-7 sm:p-8 space-y-6"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/[0.08]">
                <div className="space-y-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#ff6a00]">
                    Account Recovery
                  </p>
                  <h3 className="text-2xl font-light tracking-[-0.025em] text-white">
                    Reset Password
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setForgotPasswordOpen(false)}
                  aria-label="Close reset password dialog"
                  className="p-1.5 text-slate-500 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {resetSuccessMessage ? (
                <div className="space-y-5">
                  <div className="flex items-start gap-2.5 text-xs text-emerald-400">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <p className="leading-relaxed">{resetSuccessMessage}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setForgotPasswordOpen(false)}
                    className="w-full py-3 bg-[#ff6a00] hover:bg-[#ff7f24] text-black font-mono text-[10px] font-medium uppercase tracking-[0.22em] transition-colors cursor-pointer"
                  >
                    Return to Login
                  </button>
                </div>
              ) : (
                <form onSubmit={handleForgotPassword} className="space-y-6">
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Enter the administrator email associated with your account. A secure password
                    reset link will be sent to your inbox.
                  </p>

                  {resetErrorMessage && (
                    <div className="flex items-start gap-2 text-xs text-red-300 border-y border-red-500/30 py-2.5">
                      <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                      <span>{resetErrorMessage}</span>
                    </div>
                  )}

                  <div className="space-y-2">
                    <label className="block font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
                      Administrator Email
                    </label>
                    <input
                      type="email"
                      required
                      value={resetEmail}
                      onChange={(e) => setResetEmail(e.target.value)}
                      placeholder="admin@walgroup.com"
                      className="w-full bg-transparent border-b border-white/[0.18] focus:border-[#ff6a00] py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="flex items-center justify-end gap-5 pt-2">
                    <button
                      type="button"
                      onClick={() => setForgotPasswordOpen(false)}
                      className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400 hover:text-white transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={resetSubmitting}
                      className="px-5 py-2.5 bg-[#ff6a00] hover:bg-[#ff7f24] text-black font-mono text-[10px] font-medium uppercase tracking-[0.22em] transition-colors disabled:opacity-50 cursor-pointer"
                    >
                      {resetSubmitting ? 'Sending...' : 'Send Recovery Link'}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
