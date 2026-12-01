import { useEffect, useState } from 'react';

export default function OfflineNotice() {
    const [online, setOnline] = useState(() => (typeof navigator === 'undefined' ? true : navigator.onLine));

    useEffect(() => {
        const handleOnline = () => setOnline(true);
        const handleOffline = () => setOnline(false);
        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);
        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []);

    if (online) return null;

    return (
        <p
            role="status"
            className="border-b border-amber-500/40 bg-amber-950/60 px-4 py-2 text-center text-xs font-semibold text-amber-100"
        >
            You are offline. Screens you already opened stay readable; submitting, assessing or deciding
            needs a connection.
        </p>
    );
}
