import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  Loader2,
  Lock,
  LogIn,
  LogOut,
  ShieldCheck,
} from 'lucide-react';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { siteConfig } from '../../data/siteConfig';
import { usePageMeta } from '../../hooks/usePageMeta';

export function AdminLoginPage() {
  usePageMeta({
    title: 'Admin Login | Jangalmahal Digital Academy',
    description:
      'Private administrator login portal for Jangalmahal Digital Academy Enquiry Management Dashboard.',
  });

  const {
    user,
    authLoading,
    checkingRole,
    isAuthorizedAdmin,
    authError,
    signInWithGoogle,
    logout,
  } = useAdminAuth();

  const [signingIn, setSigningIn] = useState(false);

  if (!authLoading && !checkingRole && user && isAuthorizedAdmin) {
    return <Navigate to="/admin" replace />;
  }

  const handleGoogleLogin = async () => {
    setSigningIn(true);
    try {
      await signInWithGoogle();
    } finally {
      setSigningIn(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0C0E13] text-white flex flex-col justify-between px-4 py-8 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Subtle Brand Ambient Glow */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[560px] h-[280px] rounded-full bg-[#FF8A00]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-md w-full mx-auto flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#A1A1AA] hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to Public Website
        </Link>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF8A00]">
          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
          Staff Only
        </span>
      </div>

      <main className="relative max-w-md w-full mx-auto my-8">
        <div className="bg-[#111318] border border-white/10 rounded-2xl p-7 sm:p-9 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
          {/* Brand Identity */}
          <div className="flex items-center gap-3.5 pb-6 border-b border-white/10">
            <img
              src={siteConfig.logoUrl}
              alt="Jangalmahal Digital Academy logo"
              className="h-11 w-11 object-contain shrink-0"
            />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FF8A00]">
                JDA Administration
              </p>
              <h1 className="text-lg font-bold text-white tracking-tight">
                Enquiry Management Portal
              </h1>
            </div>
          </div>

          {authLoading || checkingRole ? (
            <div className="py-12 flex flex-col items-center justify-center text-center">
              <Loader2 className="w-7 h-7 text-[#FF8A00] animate-spin" aria-hidden="true" />
              <p className="mt-3 text-sm text-[#A1A1AA]">Verifying administrator session...</p>
            </div>
          ) : user && !isAuthorizedAdmin ? (
            <div className="mt-6 space-y-5">
              <div className="rounded-xl bg-rose-500/10 border border-rose-500/30 p-4 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-semibold text-white">Unauthorized Account</h2>
                  <p className="mt-1 text-xs text-rose-200/90 leading-relaxed">
                    {authError ||
                      'This Google account does not have administrator access to the JDA Enquiry Dashboard.'}
                  </p>
                  <p className="mt-2 text-[11px] text-[#A1A1AA]">
                    Signed in as: <span className="text-white font-medium">{user.email}</span>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={logout}
                className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#08090C] bg-[#FF8A00] hover:bg-[#FFA02E] rounded-xl transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
                Sign Out &amp; Switch Account
              </button>
            </div>
          ) : (
            <div className="mt-6 space-y-6">
              <div>
                <h2 className="text-xl font-bold text-white tracking-tight">
                  Administrator Sign In
                </h2>
                <p className="mt-1.5 text-sm text-[#A1A1AA] leading-relaxed">
                  Sign in with an authorized Jangalmahal Digital Academy Google account to view
                  student admission enquiries, manage follow-ups, and update records.
                </p>
              </div>

              {authError && (
                <div
                  role="alert"
                  className="rounded-xl bg-amber-500/10 border border-amber-500/30 p-3.5 text-xs text-amber-200 leading-relaxed"
                >
                  {authError}
                </div>
              )}

              <button
                type="button"
                disabled={signingIn}
                onClick={handleGoogleLogin}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 px-5 py-3.5 text-sm font-semibold text-[#08090C] bg-[#FF8A00] hover:bg-[#FFA02E] disabled:opacity-60 rounded-xl transition-all hover:shadow-[0_0_24px_rgba(255,138,0,0.35)] cursor-pointer"
              >
                {signingIn ? (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : (
                  <LogIn className="w-4 h-4" aria-hidden="true" />
                )}
                {signingIn ? 'Opening Google Sign-In...' : 'Continue with Google'}
              </button>

              <div className="pt-4 border-t border-white/10 flex items-start gap-2.5 text-xs text-[#A1A1AA]">
                <ShieldCheck className="w-4 h-4 text-[#FF8A00] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Protected by Firebase Authentication and Cloud Firestore role-based security rules.
                  Public website visitors cannot access student records.
                </span>
              </div>
            </div>
          )}
        </div>
      </main>

      <footer className="relative max-w-md w-full mx-auto text-center text-xs text-[#71717A]">
        Jangalmahal Digital Academy • Jhargram, West Bengal
      </footer>
    </div>
  );
}
