import { useState } from 'react';
import { createUserWithEmailAndPassword, getAdditionalUserInfo, GoogleAuthProvider, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile, } from 'firebase/auth';
import logoUrl from '../assets/images/zaneko_logo_1780609764167.png';

import { apiRequest } from '../lib/api';
import PasswordRules from './PasswordRules';
import { validatePassword } from '../utils/passwordSecurity';
import { auth } from '../lib/firebase';
function messageForAuthError(error) {
    const code = typeof error === 'object' && error !== null && 'code' in error
        ? String(error.code)
        : '';
    if (code === 'auth/email-already-in-use')
        return 'An account already uses this email. Try signing in instead.';
    if (code === 'auth/user-not-found' || code === 'auth/invalid-credential')
        return 'No account found for this email, or the password is incorrect. Please create an account first or check your password.';
    if (code === 'auth/wrong-password')
        return 'Incorrect password. Please try again or use "Forgot password?".';
    if (code === 'auth/weak-password')
        return 'Choose a password with at least 6 characters.';
    if (code === 'auth/invalid-email')
        return 'Enter a valid email address.';
    if (code === 'auth/popup-closed-by-user')
        return 'The Google sign-in window was closed before finishing.';
    if (code === 'auth/popup-blocked')
        return 'Your browser blocked the Google sign-in window. Allow pop-ups and try again.';
    if (code === 'auth/account-exists-with-different-credential') {
        return 'An account already uses this email. Sign in with the method used when it was created.';
    }
    if (code === 'auth/operation-not-allowed' || code === 'auth/configuration-not-found') {
        return 'This sign-in method is not enabled for this deployment. Contact the project administrator.';
    }
    if (error instanceof Error)
        return error.message;
    return 'We could not complete that request. Please try again.';
}
async function signOutAfterFailedSetup(error) {
    const message = messageForAuthError(error);
    if (!auth.currentUser)
        return message;
    try {
        await signOut(auth);
        return message;
    }
    catch (signOutError) {
        return `${message} Sign-out cleanup also failed: ${messageForAuthError(signOutError)}`;
    }
}
export default function Login({ onLoginSuccess, onBackHome, onPreviewDemo }) {
    const [mode, setMode] = useState('signin');
    const [profileSetup, setProfileSetup] = useState(false);
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [membershipConfirmed, setMembershipConfirmed] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);
    const beginMemberProfile = (displayName, userEmail) => {
        setFullName(displayName ?? '');
        setEmail(userEmail ?? '');
        setProfileSetup(true);
        setMessage(null);
    };
    const provisionMember = async (user) => {
        try {
            await apiRequest('/auth/ensure-member-role', { method: 'POST' });
            await user.getIdToken(true);
        } catch {
            // Account already has an assigned role; proceed to /session.
        }
    };
    const continueExistingAccount = async (user) => {
        const identity = await apiRequest('/session');
        if (identity.role === 'MEMBER') {
            const { profile } = await apiRequest('/member-profile');
            if (!profile) {
                beginMemberProfile(user.displayName, user.email);
                return;
            }
        }
        onLoginSuccess();
    };
    const handleSubmit = async (event) => {
        event.preventDefault();
        if (mode === 'signup' && !validatePassword(password).isValid) {
            setMessage({
                type: 'error',
                text: 'Choose a password that meets every requirement listed under the password field.',
            });
            return;
        }
        if (mode === 'signup' && password !== confirmPassword) {
            setMessage({ type: 'error', text: 'Passwords do not match.' });
            return;
        }
        setLoading(true);
        setMessage(null);
        try {
            const normalizedEmail = email.trim();
            if (mode === 'reset') {
                await sendPasswordResetEmail(auth, normalizedEmail);
                setMessage({ type: 'success', text: 'If that email belongs to an account, a password-reset link has been sent.' });
                return;
            }
            if (mode === 'signup') {
                const credential = await createUserWithEmailAndPassword(auth, normalizedEmail, password);
                await updateProfile(credential.user, { displayName: fullName.trim() });
                await provisionMember(credential.user);
                beginMemberProfile(fullName.trim(), normalizedEmail);
                return;
            }
            const credential = await signInWithEmailAndPassword(auth, normalizedEmail, password);
            await continueExistingAccount(credential.user);
        }
        catch (error) {
            const text = mode === 'signup'
                ? await signOutAfterFailedSetup(error)
                : messageForAuthError(error);
            setMessage({ type: 'error', text });
        }
        finally {
            setLoading(false);
        }
    };
    const handleGoogleSignIn = async () => {
        setLoading(true);
        setMessage(null);
        try {
            const provider = new GoogleAuthProvider();
            provider.setCustomParameters({ prompt: 'select_account' });
            const credential = await signInWithPopup(auth, provider);
            const accountInfo = getAdditionalUserInfo(credential);
            if (accountInfo?.isNewUser) {
                try {
                    await provisionMember(credential.user);
                }
                catch (error) {
                    throw new Error(await signOutAfterFailedSetup(error));
                }
                beginMemberProfile(credential.user.displayName, credential.user.email);
            }
            else {
                await continueExistingAccount(credential.user);
            }
        }
        catch (error) {
            setMessage({ type: 'error', text: messageForAuthError(error) });
        }
        finally {
            setLoading(false);
        }
    };
    const handleProfileSubmit = async (event) => {
        event.preventDefault();
        setLoading(true);
        setMessage(null);
        try {
            await apiRequest('/member-profile', {
                method: 'POST',
                body: JSON.stringify({ fullName: fullName.trim(), phoneNumber, membershipConfirmed }),
            });
            onLoginSuccess();
        }
        catch (error) {
            setMessage({ type: 'error', text: messageForAuthError(error) });
        }
        finally {
            setLoading(false);
        }
    };
    const handleBackHome = async () => {
        setMessage(null);
        if (profileSetup && auth.currentUser) {
            setLoading(true);
            try {
                await signOut(auth);
            }
            catch (error) {
                setMessage({ type: 'error', text: messageForAuthError(error) });
                setLoading(false);
                return;
            }
            setLoading(false);
        }
        onBackHome();
    };
    const isSignup = mode === 'signup';
    const isReset = mode === 'reset';
    return (<main className="min-h-screen bg-[#111820] text-slate-100">
      <div className="grid min-h-screen lg:grid-cols-[42%_58%]">
        <section className="flex min-h-[390px] flex-col bg-[#020810] px-5 py-5 sm:px-8 lg:min-h-screen lg:px-12 lg:py-6">
          <button type="button" onClick={() => void handleBackHome()} disabled={loading} className="w-fit rounded-lg border border-slate-700/80 px-3 py-2 text-sm text-slate-300 hover:bg-slate-900 disabled:opacity-50">
            <span aria-hidden="true">←</span> Back to Home
          </button>

          <div className="mt-6 flex items-center gap-3">
            <img src={logoUrl} alt="" className="h-11 w-11 rounded-xl object-cover"/>
            <div>
              <p className="text-xl font-bold tracking-tight text-white">Zaneko<span className="text-emerald-400">.ai</span></p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">SACCO loan workflow</p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-2">
            {['Member applications', 'Policy checks', 'Committee review'].map((label) => (<span key={label} className="rounded-lg border border-slate-700/80 bg-slate-900/50 px-3 py-1.5 font-mono text-[11px] font-medium text-slate-300">
                {label}
              </span>))}
          </div>

          <div className="my-auto py-10 lg:py-14">
            <h1 className="max-w-xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              A clearer process for SACCO loan reviews.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-300">
              Members apply, credit officers review policy checks, and an authorised committee member records the decision. People remain responsible for lending decisions.
            </p>
          </div>

          <ol className="grid gap-3 pb-2 sm:grid-cols-3 lg:grid-cols-1">
            {[
            ['01', 'Member application'],
            ['02', 'Officer assessment'],
            ['03', 'Committee decision'],
        ].map(([number, label]) => (<li key={number} className="flex items-center gap-3 rounded-xl border border-slate-800 bg-[#07111f] px-4 py-3">
                <span className="font-mono text-sm font-bold text-emerald-400">{number}</span>
                <span className="text-sm font-medium text-slate-300">{label}</span>
              </li>))}
          </ol>
        </section>

        <section className="flex min-h-[640px] flex-col bg-[#111820] px-5 py-5 sm:px-8 lg:min-h-screen lg:px-12 lg:py-6">
          <div className="flex justify-end">
            <button type="button" onClick={onPreviewDemo} disabled={loading} className="rounded-lg border border-slate-600 px-3 py-2 text-xs font-medium text-slate-300 hover:border-emerald-500/50 hover:text-emerald-200 disabled:opacity-50">
              Open the live demo <span aria-hidden="true">→</span>
            </button>
          </div>

          <div className="flex flex-1 items-center justify-center py-8">
            <section className="w-full max-w-md" aria-labelledby="auth-heading">
              {profileSetup ? (<>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">Member setup</p>
                  <h2 id="auth-heading" className="mt-3 text-2xl font-bold text-white">A couple of details</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    These same details are requested after email or Google sign-up. Phone verification is not active in this prototype.
                  </p>

                  <form onSubmit={handleProfileSubmit} className="mt-7 space-y-5">
                    <label className="block text-sm font-medium text-slate-200">
                      Full name
                      <input autoComplete="name" required minLength={2} maxLength={120} value={fullName} onChange={(event) => setFullName(event.target.value)} className="mt-2 w-full rounded-lg border border-slate-700 bg-[#090e14] px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"/>
                    </label>

                    <label className="block text-sm font-medium text-slate-200">
                      Phone number
                      <input type="tel" autoComplete="tel" required value={phoneNumber} onChange={(event) => setPhoneNumber(event.target.value)} placeholder="+254712345678" className="mt-2 w-full rounded-lg border border-slate-700 bg-[#090e14] px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"/>
                      <span className="mt-1 block text-xs text-slate-500">Enter the number in international format. It will remain unverified in this prototype.</span>
                    </label>

                    <label className="flex items-start gap-3 rounded-lg border border-slate-700/80 bg-[#0c131b] p-3 text-sm leading-5 text-slate-300">
                      <input type="checkbox" required checked={membershipConfirmed} onChange={(event) => setMembershipConfirmed(event.target.checked)} className="mt-0.5 h-4 w-4 accent-emerald-500"/>
                      <span>I am already a member of the SACCO configured for this service.</span>
                    </label>

                    {message && (<p role={message.type === 'error' ? 'alert' : 'status'} className={`rounded-lg border px-3 py-2 text-sm ${message.type === 'error'
                    ? 'border-rose-500/30 bg-rose-950/30 text-rose-200'
                    : 'border-emerald-500/30 bg-emerald-950/30 text-emerald-200'}`}>
                        {message.text}
                      </p>)}

                    <button type="submit" disabled={loading || !membershipConfirmed} className="w-full rounded-lg bg-emerald-500 px-4 py-3 text-sm font-bold text-slate-950 hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60">
                      {loading ? 'Saving details...' : 'Continue to Zaneko'}
                    </button>
                  </form>
                </>) : (<>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">
                    {isSignup ? 'Member access' : isReset ? 'Account support' : 'SACCO loan review'}
                  </p>
                  <h2 id="auth-heading" className="mt-3 text-2xl font-bold text-white">
                    {isSignup ? 'Create your account' : isReset ? 'Reset your password' : 'Welcome back'}
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    {isSignup
                ? 'Create a member account for the SACCO configured for this service. Staff accounts are assigned separately.'
                : isReset
                    ? 'Enter the email address on your account to request a reset link.'
                    : 'Sign in to continue to your SACCO loan workflow.'}
                  </p>

                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                      {isSignup && (<label className="block text-sm font-medium text-slate-200">
                          Full name
                          <input autoComplete="name" required minLength={2} maxLength={120} value={fullName} onChange={(event) => setFullName(event.target.value)} className="mt-2 w-full rounded-lg border border-slate-700 bg-[#090e14] px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"/>
                        </label>)}

                      <label className="block text-sm font-medium text-slate-200">
                        Email address
                        <input type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="name@example.com" className="mt-2 w-full rounded-lg border border-slate-700 bg-[#090e14] px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"/>
                      </label>

                      {!isReset && (<label className="block text-sm font-medium text-slate-200">
                          <span className="flex items-center justify-between gap-3">
                            Password
                            {!isSignup && (<button type="button" onClick={() => { setMode('reset'); setMessage(null); }} className="text-xs font-medium text-sky-400 hover:text-sky-300">
                                Forgot password?
                              </button>)}
                          </span>
                          <span className="mt-2 flex rounded-lg border border-slate-700 bg-[#090e14] focus-within:border-emerald-400">
                            <input type={showPassword ? 'text' : 'password'} autoComplete={isSignup ? 'new-password' : 'current-password'} minLength={6} required value={password} onChange={(event) => setPassword(event.target.value)} className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-white outline-none"/>
                            <button type="button" onClick={() => setShowPassword((shown) => !shown)} className="px-3 text-xs font-semibold text-slate-400 hover:text-white" aria-label={showPassword ? 'Hide password' : 'Show password'}>
                              {showPassword ? 'Hide' : 'Show'}
                            </button>
                          </span>
                        </label>)}

                      {isSignup && <PasswordRules password={password} />}

                      {isSignup && (<label className="block text-sm font-medium text-slate-200">
                          Confirm password
                          <input type={showPassword ? 'text' : 'password'} autoComplete="new-password" minLength={6} required value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} className="mt-2 w-full rounded-lg border border-slate-700 bg-[#090e14] px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"/>
                        </label>)}

                      {message && (<p role={message.type === 'error' ? 'alert' : 'status'} className={`rounded-lg border px-3 py-2 text-sm ${message.type === 'error'
                    ? 'border-rose-500/30 bg-rose-950/30 text-rose-200'
                    : 'border-emerald-500/30 bg-emerald-950/30 text-emerald-200'}`}>
                          {message.text}
                        </p>)}

                      <button type="submit" disabled={loading} className="w-full rounded-lg bg-emerald-500 px-4 py-3 text-sm font-bold text-slate-950 hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60">
                        {loading ? 'Please wait...' : isSignup ? 'Create member account' : isReset ? 'Send reset link' : 'Sign in'}
                      </button>
                  </form>

                  {!isReset && (<>
                      <div className="my-6 flex items-center gap-4" aria-hidden="true">
                        <span className="h-px flex-1 bg-slate-800"/>
                        <span className="font-mono text-sm text-slate-500">or continue with</span>
                        <span className="h-px flex-1 bg-slate-800"/>
                      </div>
                      <button type="button" onClick={() => void handleGoogleSignIn()} disabled={loading} className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-700 bg-[#090e14] px-4 py-4 text-sm font-semibold text-slate-100 hover:border-slate-500 hover:bg-slate-900 disabled:cursor-not-allowed disabled:opacity-60">
                        <svg aria-hidden="true" viewBox="0 0 48 48" className="h-5 w-5" xmlns="http://www.w3.org/2000/svg">
                          <path fill="#4285F4" d="M43.611 20.083H42V20H24v8h11.303a12.02 12.02 0 0 1-4.178 5.571l6.571 5.096C41.55 34.556 44 29.62 44 24c0-1.341-.138-2.65-.389-3.917z"/>
                          <path fill="#34A853" d="M24 44c5.518 0 10.143-1.833 13.524-4.949l-6.57-5.096C29.21 35.6 26.82 36.5 24 36.5c-5.19 0-9.6-3.5-11.18-8.2l-6.78 5.24C9.4 39.85 16.1 44 24 44z"/>
                          <path fill="#FBBC05" d="M12.82 28.3A12.08 12.08 0 0 1 12 24c0-1.48.27-2.9.75-4.23l-6.78-5.24A19.94 19.94 0 0 0 4 24c0 3.22.77 6.27 2.13 8.97l6.69-4.67z"/>
                          <path fill="#EA4335" d="M24 11.5c3 0 5.7 1.03 7.8 3.06l5.84-5.84C34.08 5.54 29.4 4 24 4 16.1 4 9.4 8.15 5.97 14.77l6.78 5.24C14.4 15 18.8 11.5 24 11.5z"/>
                        </svg>
                        {loading ? 'Connecting to Google...' : 'Continue with Google'}
                      </button>
                      <div className="mt-7 text-center text-sm">
                        {isSignup ? (<p className="text-slate-200">
                            Already have an account?{' '}
                            <button type="button" onClick={() => { setMode('signin'); setMessage(null); }} className="font-semibold text-sky-400 hover:text-sky-300">Sign in</button>
                          </p>) : (<p className="text-slate-200">
                            Don&apos;t have an account?{' '}
                            <button type="button" onClick={() => { setMode('signup'); setMessage(null); }} className="font-semibold text-sky-400 hover:text-sky-300">Create account</button>
                          </p>)}
                      </div>
                      <p className="mt-16 text-center text-sm leading-6 text-slate-300">
                        By continuing you agree to Zaneko.ai&apos;s{' '}
                        <a href="https://app.termly.io/document/terms-and-conditions/7b30ad8a-3141-4078-a209-9a95faf63084" target="_blank" rel="noreferrer" className="font-medium text-sky-400 underline underline-offset-2 hover:text-sky-300">
                          Terms of Service
                        </a>
                        {' '}and{' '}
                        <a href="https://www.privacypolicies.com/live/04e06c82-d9fc-4b2a-8ef6-e24faff7a040" target="_blank" rel="noreferrer" className="font-medium text-sky-400 underline underline-offset-2 hover:text-sky-300">
                          Privacy Policy
                        </a>
                        .
                      </p>
                    </>)}

                  {isReset && (<button type="button" onClick={() => { setMode('signin'); setMessage(null); }} className="mt-5 text-sm font-semibold text-sky-400 hover:text-sky-300">
                      Back to sign in
                    </button>)}
                </>)}
            </section>
          </div>

          
          <p className="mx-auto max-w-md pb-2 text-center text-xs leading-5 text-slate-500">
            
          </p>
        </section>
      </div>
    </main>);
}
