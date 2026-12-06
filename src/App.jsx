import { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import ChatAgent from './components/ChatAgent';
import DeskLayout from './components/DeskLayout';
import DemoWorkspace from './components/DemoWorkspace';
import Login from './components/Login';
import OfflineNotice from './components/OfflineNotice';
import PublicLanding from './components/PublicLanding';
import WorkflowDesk from './components/WorkflowDesk';
import { auth } from './lib/firebase';

export default function App() {
    const [user, setUser] = useState(null);
    const [authReady, setAuthReady] = useState(false);
    const [loginOpen, setLoginOpen] = useState(false);
    const [demoPreview, setDemoPreview] = useState(false);

    useEffect(
        () =>
            onAuthStateChanged(auth, (firebaseUser) => {
                setUser(
                    firebaseUser
                        ? {
                              email: firebaseUser.email || '',
                              displayName: firebaseUser.displayName,
                          }
                        : null,
                );
                setAuthReady(true);
            }),
        [],
    );

    if (!authReady) {
        return (
            <main className="grid min-h-screen place-items-center bg-[#020810] px-4 text-slate-100">
                <p className="text-sm text-slate-300">Checking your sign-in...</p>
            </main>
        );
    }

    if (demoPreview) {
        return (
            <>
                <OfflineNotice />
                <DemoWorkspace
                    onExit={() => setDemoPreview(false)}
                    onSignIn={() => {
                        setDemoPreview(false);
                        setLoginOpen(!user);
                    }}
                />
            </>
        );
    }

    if (!user || loginOpen) {
        return (
            <>
                <PublicLanding
                    onSignIn={() => setLoginOpen(true)}
                    onPreviewDemo={() => setDemoPreview(true)}
                />
                {loginOpen && (
                    <div
                        className="fixed inset-0 z-[100] overflow-y-auto bg-[#020810]"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Sign in or create a member account"
                    >
                        <Login
                            onLoginSuccess={() => setLoginOpen(false)}
                            onBackHome={() => setLoginOpen(false)}
                            onPreviewDemo={() => {
                                setLoginOpen(false);
                                setDemoPreview(true);
                            }}
                        />
                    </div>
                )}
            </>
        );
    }

    return (
        <DeskLayout
            actions={
                <>
                    <span className="max-w-[14rem] truncate text-xs text-slate-400" title={user.email}>
                        {user.displayName || user.email}
                    </span>
                    <button
                        type="button"
                        onClick={() => void auth.signOut()}
                        className="rounded-lg border border-slate-700 px-3 py-2 text-sm font-semibold text-slate-200 hover:bg-slate-900"
                    >
                        Sign out
                    </button>
                </>
            }
        >
            <WorkflowDesk />
            <ChatAgent />
        </DeskLayout>
    );
}
