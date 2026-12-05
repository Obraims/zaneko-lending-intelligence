import React, { useState } from 'react';
import logoUrl from '../assets/images/zaneko_logo_1780609764167.png';
import LegalModal from './LegalModal';
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  Phone,
  Building2,
  ArrowLeft,
  Loader2,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { auth } from '../lib/firebase';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signInWithCustomToken,
  sendPasswordResetEmail,
  updateProfile,
} from 'firebase/auth';
import { PasswordFieldWithRules } from '../components/PasswordFieldWithRules';
import { validatePassword } from '../utils/passwordSecurity';


interface LoginProps {
  onBackToHome: () => void;
}

export default function Login({ onBackToHome }: LoginProps) {
  const [activeTab, setActiveTab] = useState<'email' | 'phone' | 'sso'>('email');
  const [showPassword, setShowPassword] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [isForgotPassword, setIsForgotPassword] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isPasswordValid, setIsPasswordValid] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [ssoDomain, setSsoDomain] = useState('');
  const [signUpName, setSignUpName] = useState('');
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');
  const [forgotEmail, setForgotEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Legal modal states
  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [legalModalTab, setLegalModalTab] = useState<'terms' | 'privacy'>('terms');

  // Framer Motion staggered transition variants
  const leftPanelContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      }
    }
  };

  const leftItemReveal = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as const
      }
    }
  };

  const clearMessage = () => setMessage(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearMessage();

    if (isSignUp && !isForgotPassword && !validatePassword(signUpPassword).isValid) {
      setMessage({
        type: 'error',
        text: 'Please ensure your password meets all security requirements.',
      });
      return;
    }

    setLoading(true);

    try {
      if (isForgotPassword) {
        if (!forgotEmail) {
          setMessage({ type: 'error', text: 'Please enter your institutional email.' });
          setLoading(false);
          return;
        }
        await sendPasswordResetEmail(auth, forgotEmail.trim());
        setMessage({ type: 'success', text: 'A secure password-reset link has been sent to your email.' });
        setTimeout(() => {
          setIsForgotPassword(false);
          clearMessage();
        }, 3000);
        return;
      }

      if (isSignUp) {
        const credential = await createUserWithEmailAndPassword(auth, signUpEmail.trim(), signUpPassword);
        if (signUpName.trim()) {
          await updateProfile(credential.user, { displayName: signUpName.trim() });
        }
        setMessage({ type: 'success', text: 'Member account created. Establishing secure session...' });
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      }
    } catch (cause) {
      const code = typeof cause === 'object' && cause !== null && 'code' in cause
        ? String(cause.code)
        : '';
      const message = cause instanceof Error ? cause.message : 'Authentication request failed.';
      const errorText = code === 'auth/weak-password'
        ? 'Password is too weak. Please use at least 6 characters.'
        : code === 'auth/email-already-in-use'
          ? 'This email is already registered.'
          : code === 'auth/invalid-credential'
            ? 'Invalid sign-in credentials. Please check your details or reset your password.'
            : message;
      setMessage({ type: 'error', text: errorText });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    clearMessage();
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (cause) {
      const code = typeof cause === 'object' && cause !== null && 'code' in cause
        ? String(cause.code)
        : '';
      setMessage({
        type: 'error',
        text: code === 'auth/popup-closed-by-user'
          ? 'Google sign-in was cancelled.'
          : cause instanceof Error ? cause.message : 'Google sign-in failed.',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDemoSignIn = async () => {
    setLoading(true);
    clearMessage();
    try {
      const response = await fetch('/api/demo-session', { method: 'POST' });
      const result = await response.json() as { customToken?: string; error?: string };
      if (!response.ok || !result.customToken) {
        throw new Error(result.error || 'Sandbox demo access is not available.');
      }
      await signInWithCustomToken(auth, result.customToken);
    } catch (cause) {
      setMessage({
        type: 'error',
        text: cause instanceof Error ? cause.message : 'Sandbox demo sign-in failed.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#15161a] select-none text-slate-100 overflow-hidden">

      {/* LEFT PANEL - midnight navy visual, stats, badges */}
      <motion.div
        variants={leftPanelContainer}
        initial="hidden"
        animate="visible"
        className="w-full lg:w-[42%] bg-gradient-to-br from-[#0c1326] via-[#070b15] to-[#03050a] flex flex-col justify-between p-8 sm:p-12 lg:p-16 relative border-b lg:border-b-0 lg:border-r border-slate-800/50"
      >

        {/* Soft glowing concentric blur circle overlay */}
        <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/8 right-1/4 w-60 h-60 bg-emerald-500/5 rounded-full blur-[80px] pointer-events-none" />

        {/* LOGO AREA */}
        <motion.div variants={leftItemReveal} className="relative">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 overflow-hidden rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/10 border border-slate-700 bg-slate-950">
              <img src={logoUrl} alt="Zaneko.ai Logo" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div>
              <span className="font-sans text-xl font-bold text-white tracking-tight">Zaneko<span className="text-emerald-400 font-medium">.ai</span></span>
              <span className="block text-[9px] text-slate-400 tracking-widest uppercase -mt-1 font-mono">Lending Intelligence</span>
            </div>
          </div>

          {/* Badges block exactly matching the screenshot */}
          <div className="flex flex-wrap gap-2 mt-8">
            <span className="inline-flex items-center text-[10px] font-mono font-bold text-slate-350 bg-slate-400/5 border border-slate-700/60 rounded-lg px-2.5 py-1 backdrop-blur-sm shadow-sm">
              SOC 2 Type II
            </span>
            <span className="inline-flex items-center text-[10px] font-mono font-bold text-slate-350 bg-slate-400/5 border border-slate-700/60 rounded-lg px-2.5 py-1 backdrop-blur-sm shadow-sm">
              Zero Hallucinations
            </span>
            <span className="inline-flex items-center text-[10px] font-mono font-bold text-slate-350 bg-slate-400/5 border border-slate-700/60 rounded-lg px-2.5 py-1 backdrop-blur-sm shadow-sm">
              30-Day SLA
            </span>
          </div>
        </motion.div>

        {/* HEADERS */}
        <motion.div variants={leftItemReveal} className="my-12 lg:my-0 relative">
          <h1 className="text-2xl sm:text-3xl lg:text-3.5xl font-extrabold text-[#f1f5f9] tracking-tight leading-tight">
            Institutional-grade lending automation for SACCOs & commercial lenders
          </h1>
          <p className="text-sm lg:text-base text-slate-400 mt-6 leading-relaxed">
            Declarative policy compilers. Page-level evidence. Deterministic compliance — no drift, no guesswork.
          </p>
        </motion.div>

        {/* BOTTOM STAT CARDS exactly matching screenshot */}
        <motion.div variants={leftItemReveal} className="space-y-3.5 relative">

          <div className="flex items-center space-x-5 px-5 py-3.5 rounded-xl border border-slate-800/60 bg-[#0c1222]/50 backdrop-blur-md shadow-lg transition-all duration-300 hover:border-slate-700/60 hover:bg-[#0f172b]/75 hover:-translate-y-0.5 group">
            <div className="w-16 flex-shrink-0">
              <span className="text-emerald-400 text-lg sm:text-xxl font-extrabold tracking-tight group-hover:text-emerald-350 transition-colors">95%</span>
            </div>
            <div className="border-l border-slate-800/80 pl-4">
              <span className="text-slate-300 text-xs sm:text-sm font-medium">Reduction in process time</span>
            </div>
          </div>

          <div className="flex items-center space-x-5 px-5 py-3.5 rounded-xl border border-slate-800/60 bg-[#0c1222]/50 backdrop-blur-md shadow-lg transition-all duration-300 hover:border-slate-700/60 hover:bg-[#0f172b]/75 hover:-translate-y-0.5 group">
            <div className="w-16 flex-shrink-0">
              <span className="text-emerald-400 text-lg sm:text-xxl font-extrabold tracking-tight group-hover:text-emerald-350 transition-colors">$1.4B</span>
            </div>
            <div className="border-l border-slate-800/80 pl-4">
              <span className="text-slate-300 text-xs sm:text-sm font-medium">Active loan pipelines</span>
            </div>
          </div>

          <div className="flex items-center space-x-5 px-5 py-3.5 rounded-xl border border-slate-800/60 bg-[#0c1222]/50 backdrop-blur-md shadow-lg transition-all duration-350 hover:border-slate-700/60 hover:bg-[#0f172b]/75 hover:-translate-y-0.5 group">
            <div className="w-16 flex-shrink-0">
              <span className="text-emerald-400 text-lg sm:text-xxl font-extrabold tracking-tight group-hover:text-emerald-350 transition-colors">100%</span>
            </div>
            <div className="border-l border-slate-800/80 pl-4">
              <span className="text-slate-300 text-xs sm:text-sm font-medium">Evidence accuracy rate</span>
            </div>
          </div>

        </motion.div>

      </motion.div>

      {/* RIGHT PANEL - clean workspace login forms */}
      <div className="w-full lg:w-[58%] bg-[#1a1b1e] flex flex-col justify-center items-center px-6 py-12 sm:p-16 lg:p-24 relative">
        <button
          type="button"
          onClick={onBackToHome}
          className="absolute top-4 right-4 flex items-center space-x-1.5 rounded-lg border border-slate-700 bg-slate-900/40 px-3 py-1.5 text-xs font-mono text-slate-400 transition-colors hover:border-slate-600 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </button>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="w-full max-w-md space-y-7 z-10"
        >

          <AnimatePresence mode="wait">
            {!isSignUp && !isForgotPassword ? (
              <motion.div
                key="signin-flow"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2.5xl font-bold tracking-tight text-white mb-2 font-display">Welcome back</h2>
                  <p className="text-sm text-slate-450">Sign in to your Zaneko.ai workspace</p>
                </div>

                <div className="grid grid-cols-3 p-1.5 bg-[#121214] border border-[#26272b] rounded-xl relative">
                  {(['email', 'phone', 'sso'] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => { setActiveTab(tab); clearMessage(); }}
                      className={`relative py-2 text-xs font-semibold rounded-lg transition-all ${
                        activeTab === tab
                          ? 'bg-[#292a2e] text-white shadow-sm border border-[#3e3f43]/40'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {tab === 'email' ? 'Email' : tab === 'phone' ? 'Phone' : 'SSO'}
                    </button>
                  ))}
                </div>

                {activeTab === 'email' ? (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Work email</label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500"><Mail className="w-4 h-4" /></span>
                          <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@institution.com"
                            className="w-full bg-[#121214] border border-[#2b2c30] rounded-xl py-3 pl-10 pr-4 text-xs text-slate-200 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 placeholder:text-slate-600 transition-all font-sans"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex justify-between items-center">
                          <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Password</label>
                          <button
                            type="button"
                            onClick={() => setIsForgotPassword(true)}
                            className="text-xs text-blue-500 hover:text-blue-400 transition-colors"
                          >
                            Forgot password?
                          </button>
                        </div>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500"><Lock className="w-4 h-4" /></span>
                          <input
                            type={showPassword ? 'text' : 'password'}
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className="w-full bg-[#121214] border border-[#2b2c30] rounded-xl py-3 pl-10 pr-10 text-xs text-slate-200 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 placeholder:text-slate-600 transition-all font-mono"
                          />
                          <button
                            type="button"
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-500 hover:text-slate-350"
                          >
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>
                    </div>

                    <AnimatePresence>
                      {message && <AuthMessage message={message} />}
                    </AnimatePresence>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full text-center py-3.5 px-4 rounded-xl font-black bg-emerald-500 hover:bg-[#34d399] text-slate-950 transition-all shadow-lg shadow-emerald-500/10 focus:ring-2 focus:ring-emerald-400/40 active:scale-98 relative flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50 duration-150"
                    >
                      {loading ? <><Loader2 className="w-4 h-4 animate-spin" /><span>Authorizing secure session...</span></> : <span>Sign in</span>}
                    </button>
                  </form>
                ) : (
                  <div className="space-y-4">
                    {activeTab === 'phone' ? (
                      <>
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider font-mono" htmlFor="phone-sign-in">Work Phone Number</label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500"><Phone className="w-4 h-4" /></span>
                          <input
                            id="phone-sign-in"
                            type="tel"
                            value={phoneNumber}
                            onChange={(event) => setPhoneNumber(event.target.value)}
                            placeholder="+254 7XX XXX XXX"
                            className="w-full bg-[#121214] border border-[#2b2c30] rounded-xl py-3 pl-10 pr-4 text-xs text-slate-200 focus:outline-none focus:border-blue-500 placeholder:text-slate-600 transition-all font-mono"
                          />
                        </div>
                        <p role="status" className="rounded-lg border border-amber-500/20 bg-amber-500/10 p-3 text-xs text-amber-200">
                          Phone authentication is not configured. Use email or Google sign-in.
                        </p>
                        <button type="button" disabled className="w-full rounded-xl border border-slate-700 px-4 py-3 text-xs text-slate-500">Phone sign-in unavailable</button>
                      </>
                    ) : (
                      <>
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider font-mono" htmlFor="sso-domain">Corporate Domain</label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500"><Building2 className="w-4 h-4" /></span>
                          <input
                            id="sso-domain"
                            type="text"
                            value={ssoDomain}
                            onChange={(event) => setSsoDomain(event.target.value)}
                            placeholder="sacco-institution.org"
                            className="w-full bg-[#121214] border border-[#2b2c30] rounded-xl py-3 pl-10 pr-4 text-xs text-slate-200 focus:outline-none focus:border-blue-500 placeholder:text-slate-600 transition-all"
                          />
                        </div>
                        <p role="status" className="rounded-lg border border-amber-500/20 bg-amber-500/10 p-3 text-xs text-amber-200">
                          Enterprise SSO is not configured for this application.
                        </p>
                        <div className="grid grid-cols-2 gap-3">
                          <button type="button" disabled className="rounded-xl border border-slate-700 px-3 py-2.5 text-xs text-slate-500">Microsoft SSO unavailable</button>
                          <button type="button" disabled className="rounded-xl border border-slate-700 px-3 py-2.5 text-xs text-slate-500">Okta unavailable</button>
                        </div>
                      </>
                    )}
                    <AnimatePresence>
                      {message && <AuthMessage message={message} />}
                    </AnimatePresence>
                  </div>
                )}

                {/* OR divider exactly matching the screenshot style */}
                <div className="relative my-7 flex items-center">
                  <div className="flex-grow border-t border-slate-800/80"></div>
                  <span className="flex-shrink mx-4 text-xs text-slate-500 font-mono font-bold bg-[#1a1b1e] px-2.5">
                    or continue with
                  </span>
                  <div className="flex-grow border-t border-slate-800/80"></div>
                </div>

                {/* Continue with Google button with polished G logo */}
                <button
                  type="button"
                  onClick={handleGoogleLogin}
                  disabled={loading}
                  className="w-full flex items-center justify-center space-x-3 py-3 px-4 border border-[#2d2e32] hover:border-slate-600 bg-[#121214] hover:bg-slate-900 rounded-xl font-medium text-slate-200 hover:text-white transition-all shadow-sm active:scale-98 cursor-pointer"
                >
                  <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      fill="#4285F4"
                    />
                    <path
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      fill="#34A853"
                    />
                    <path
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22c-.87-2.6-2.86-4.53-5.21-4.53H5.84z"
                      fill="#FBBC05"
                    />
                    <path
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                      fill="#EA4335"
                    />
                  </svg>
                  <span className="text-xs font-bold">Continue with Google</span>
                </button>

                <button
                  type="button"
                  onClick={() => void handleDemoSignIn()}
                  disabled={loading}
                  className="w-full flex items-center justify-center space-x-3 py-3 px-4 border border-[#2d2e32] hover:border-slate-600 bg-[#121214] hover:bg-slate-900 rounded-xl font-medium text-slate-200 hover:text-white transition-all shadow-sm active:scale-98 cursor-pointer disabled:opacity-50"
                >
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  <span className="text-xs font-bold">{loading ? 'Opening sandbox…' : 'Sandbox Demo Sign In'}</span>
                </button>
                <p className="text-center text-[10px] text-slate-500">
                  Dedicated read-only demo identity. Access is available only when the server demo environment is configured.
                </p>

                {/* Switch to Sign Up Flow */}
                <div className="text-center mt-6">
                  <span className="text-xs text-slate-450">Don't have an account? </span>
                  <button
                    type="button"
                    onClick={() => { setIsSignUp(true); clearMessage(); }}
                    className="text-xs text-blue-500 hover:text-blue-400 font-bold transition-all underline decoration-dotted underline-offset-4"
                  >
                    Create account
                  </button>
                </div>
              </motion.div>
            ) : isForgotPassword ? (
              <motion.div
                key="forgot-flow"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2.5xl font-bold tracking-tight text-white mb-2">Reset Password</h2>
                  <p className="text-sm text-slate-450">Enter your email and we'll secure your login link</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Work email</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500">
                        <Mail className="w-4 h-4" />
                      </span>
                      <input
                        type="email"
                        required
                        value={forgotEmail}
                        onChange={(e) => setForgotEmail(e.target.value)}
                        placeholder="you@institution.com"
                        className="w-full bg-[#121214] border border-[#2b2c30] rounded-xl py-3 pl-10 pr-4 text-xs text-slate-200 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 placeholder:text-slate-600 transition-all font-sans"
                      />
                    </div>
                  </div>

                  <AnimatePresence>
                    {message && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className={`flex items-start p-3 rounded-lg text-xs leading-relaxed ${
                          message.type === 'success'
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : 'bg-red-500/10 text-red-400 border border-red-500/20'
                        }`}
                      >
                        <CheckCircle2 className="w-4.5 h-4.5 mr-2 flex-shrink-0 mt-0.5 text-emerald-400" />
                        <span className="flex-1">{message.text}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <button
                    type="submit"
                    disabled={loading || !isPasswordValid}
                    className="w-full text-center py-3 px-4 rounded-xl font-semibold border border-[#3e3f43]/70 bg-[#292a2e]/40 hover:bg-[#292a2e]/80 text-slate-100 transition-all shadow-md active:scale-98 relative flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <span>Request reset link</span>}
                  </button>

                  <button
                    type="button"
                    onClick={() => { setIsForgotPassword(false); clearMessage(); }}
                    className="w-full text-center py-3 px-4 rounded-xl font-semibold border border-slate-800/80 text-slate-400 hover:text-slate-300 bg-transparent hover:bg-slate-905 transition-all text-xs cursor-pointer"
                  >
                    Return to Sign In
                  </button>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="signup-flow"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2.5xl font-bold tracking-tight text-white mb-2">Create Account</h2>
                  <p className="text-sm text-slate-450">Establish a secure workspace for your Sacco or Credit Union</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Full Name</label>
                    <input
                      type="text"
                      required
                      value={signUpName}
                      onChange={(e) => setSignUpName(e.target.value)}
                      placeholder="e.g. Joseph Kamau"
                      className="w-full bg-[#121214] border border-[#2b2c30] rounded-xl py-3 px-4 text-xs text-slate-200 focus:outline-none focus:border-blue-500 placeholder:text-slate-600 transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Work email</label>
                    <input
                      type="email"
                      required
                      value={signUpEmail}
                      onChange={(e) => setSignUpEmail(e.target.value)}
                      placeholder="joseph@stimasacco.co.ke"
                      className="w-full bg-[#121214] border border-[#2b2c30] rounded-xl py-3 px-4 text-xs text-slate-200 focus:outline-none focus:border-blue-500 placeholder:text-slate-600 transition-all"
                    />
                  </div>

                  <PasswordFieldWithRules
                    value={signUpPassword}
                    onChange={setSignUpPassword}
                    onValidityChange={setIsPasswordValid}
                  />

                  <AnimatePresence>
                    {message && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="flex items-start p-3 bg-red-500/10 text-red-400 border border-red-500/20 rounded-lg text-xs"
                      >
                        <AlertCircle className="w-4.5 h-4.5 mr-2 flex-shrink-0 font-bold" />
                        <span className="flex-1">{message.text}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full text-center py-3.5 px-4 rounded-xl font-bold border border-[#3e3f43]/80 bg-[#292a2e]/40 hover:bg-[#292a2e]/85 text-slate-100 transition-all shadow-md active:scale-98 relative flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <span>Create Workspace Account</span>}
                  </button>

                  <div className="text-center mt-4">
                    <span className="text-xs text-slate-450">Already have a workspace? </span>
                    <button
                      type="button"
                      onClick={() => { setIsSignUp(false); clearMessage(); }}
                      className="text-xs text-blue-500 hover:text-blue-400 font-bold transition-all underline decoration-dotted underline-offset-4"
                    >
                      Sign In
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

          {/* PRIVACY & TERMS FOOTER exactly matching screenshot */}
          <div className="text-[11px] text-slate-450 text-center leading-relaxed mt-10">
            By continuing you agree to Zaneko.ai's{' '}
            <a
              href="https://app.termly.io/document/terms-and-conditions/7b30ad8a-3141-4078-a209-9a95faf63084"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-200 font-medium transition-colors underline decoration-slate-650 underline-offset-2 inline-block cursor-pointer"
              id="login-tos-btn"
            >
              Terms of Service
            </a>{' '}
            and{' '}
            <a
              href="https://www.privacypolicies.com/live/04e06c82-d9fc-4b2a-8ef6-e24faff7a040"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-200 font-medium transition-colors underline decoration-slate-650 underline-offset-2 inline-block cursor-pointer"
              id="login-privacy-btn"
            >
              Privacy Policy
            </a>
            .
          </div>

          <LegalModal
            isOpen={legalModalOpen}
            onClose={() => setLegalModalOpen(false)}
            initialTab={legalModalTab}
          />

        </motion.div>

      </div>

    </div>
  );
}

function AuthMessage({ message }: { message: { type: 'success' | 'error'; text: string } }) {
  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      className={`flex items-start p-3 rounded-lg text-xs leading-relaxed ${
        message.type === 'success'
          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
          : 'bg-red-500/10 text-red-400 border border-red-500/20'
      }`}
    >
      {message.type === 'success'
        ? <CheckCircle2 className="w-4.5 h-4.5 mr-2 flex-shrink-0 mt-0.5 text-emerald-400" />
        : <AlertCircle className="w-4.5 h-4.5 mr-2 flex-shrink-0 mt-0.5 text-red-400" />}
      <span className="flex-1">{message.text}</span>
    </motion.div>
  );
}
