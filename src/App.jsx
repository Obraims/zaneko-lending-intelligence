import { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import logoUrl from './assets/images/zaneko_logo_1780609764167.png';
import Login from './components/Login';
import PublicLanding from './components/PublicLanding';
import WorkflowDesk from './components/WorkflowDesk';
import { auth } from './lib/firebase';
import SandboxExperience from './SandboxExperience';
export default function App() {
    const [user, setUser] = useState(null);
    const [authReady, setAuthReady] = useState(false);
    const [loginOpen, setLoginOpen] = useState(false);
    const [demoPreview, setDemoPreview] = useState(false);
    useEffect(() => onAuthStateChanged(auth, (firebaseUser) => {
        setUser(firebaseUser
            ? {
                email: firebaseUser.email || '',
                displayName: firebaseUser.displayName,
            }
            : null);
        setAuthReady(true);
    }), []);
    if (!authReady) {
        return (<main className="grid min-h-screen place-items-center bg-[#020810] px-4 text-slate-100">
        <p className="text-sm text-slate-300">Checking your sign-in...</p>
      </main>);
    }
    if (demoPreview) {
        return (<SandboxExperience onExitDemo={() => setDemoPreview(false)} onSignIn={() => {
                setDemoPreview(false);
                setLoginOpen(!user);
            }}/>);
    }
    if (!user || loginOpen) {
        return (<>
        <PublicLanding onSignIn={() => setLoginOpen(true)} onPreviewDemo={() => setDemoPreview(true)}/>
        {loginOpen && (<div className="fixed inset-0 z-[100] overflow-y-auto bg-[#020810]" role="dialog" aria-modal="true" aria-label="Sign in or create a member account">
            <Login onLoginSuccess={() => setLoginOpen(false)} onBackHome={() => setLoginOpen(false)} onPreviewDemo={() => {
                    setLoginOpen(false);
                    setDemoPreview(true);
                }}/>
          </div>)}
      </>);
    }
    return (<div className="min-h-screen bg-[#020810] text-slate-100">
      <header className="border-b border-emerald-500/10 bg-[#020810]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <a href="#desk" className="flex items-center gap-3" aria-label="Zaneko underwriting desk">
            <img src={logoUrl} alt="" className="h-9 w-9 rounded-lg object-cover"/>
            <span className="font-bold tracking-wide text-white">ZANEKO</span>
            <span className="hidden border-l border-slate-700 pl-3 text-sm text-slate-300 sm:inline">Underwriting desk</span>
          </a>
          <div className="flex items-center gap-3">
            <span className="max-w-[14rem] truncate text-xs text-slate-400" title={user.email}>
              {user.displayName || user.email}
            </span>
            <button type="button" onClick={() => void auth.signOut()} className="rounded-lg border border-slate-700 px-3 py-2 text-sm font-semibold text-slate-200 hover:bg-slate-900">
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main id="desk" className="mx-auto max-w-7xl px-4 py-7 sm:px-6">
        <WorkflowDesk />
      </main>
    </div>);
}
