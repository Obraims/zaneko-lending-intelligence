import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
const rootElement = document.getElementById('root');
if (!rootElement)
    throw new Error('Zaneko root element is missing.');
const root = createRoot(rootElement);
const firebaseApiKey = import.meta.env.VITE_FIREBASE_API_KEY?.trim();
const renderStartupError = (cause) => {
    console.error('Zaneko failed to start.', cause);
    root.render(<main className="grid min-h-screen place-items-center bg-slate-950 px-6 text-slate-100">
      <section className="max-w-xl rounded-2xl border border-slate-700 bg-slate-900 p-8 shadow-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-400">Zaneko</p>
        <h1 className="mt-3 text-2xl font-semibold">This deployment could not start</h1>
        <p role="alert" className="mt-3 leading-7 text-slate-300">
          The application failed while loading. Check the browser console for the startup error, then retry after the deployment is fixed.
        </p>
      </section>
    </main>);
};
const appModule = firebaseApiKey ? import('./App.jsx') : import('./DemoPreviewApp');
void appModule
    .then(({ default: App }) => {
    root.render(<StrictMode>
        <App />
      </StrictMode>);
})
    .catch(renderStartupError);
// Earlier versions registered a caching service worker. This app does not use
// one (there is no offline mode), so remove any stale registration that could
// serve an outdated copy of the interface.
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistrations()
        .then((registrations) => Promise.all(registrations.map((registration) => registration.unregister())))
        .catch(() => undefined);
}
