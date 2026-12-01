/*
 * Zaneko service worker.
 *
 * Purpose: keep the interface usable without a network. The app shell and the
 * already-requested static files are cached, so a screen that has been opened
 * once can be opened again offline. Requests under /api/ are never cached: they
 * are the live record, and showing a stale loan decision as if it were current
 * would be worse than telling the user they are offline.
 */

const CACHE_NAME = 'zaneko-shell-v1';
const SHELL_FALLBACK = '/index.html';
const SHELL_FILES = [
    '/',
    SHELL_FALLBACK,
    '/offline.html',
    '/manifest.json',
    '/logo.png',
    '/pwa-192.png',
    '/pwa-512.png',
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        (async () => {
            const cache = await caches.open(CACHE_NAME);
            // Cache each file on its own so one missing file cannot fail the install.
            await Promise.all(
                SHELL_FILES.map((file) => cache.add(file).catch(() => undefined)),
            );
            await self.skipWaiting();
        })(),
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        (async () => {
            const names = await caches.keys();
            await Promise.all(
                names.filter((name) => name !== CACHE_NAME).map((name) => caches.delete(name)),
            );
            await self.clients.claim();
        })(),
    );
});

async function networkFirstNavigation(request) {
    const cache = await caches.open(CACHE_NAME);
    try {
        const response = await fetch(request);
        if (response && response.ok) {
            await cache.put(SHELL_FALLBACK, response.clone());
        }
        return response;
    } catch {
        return (
            (await cache.match(SHELL_FALLBACK)) ??
            (await cache.match('/offline.html')) ??
            Response.error()
        );
    }
}

async function staleWhileRevalidate(request) {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    const network = fetch(request)
        .then(async (response) => {
            if (response && response.ok) {
                await cache.put(request, response.clone());
            }
            return response;
        })
        .catch(() => null);
    if (cached) return cached;
    return (await network) ?? Response.error();
}

self.addEventListener('fetch', (event) => {
    const { request } = event;
    if (request.method !== 'GET') return;

    const url = new URL(request.url);
    if (url.origin !== self.location.origin) return;
    // Live data stays live: never serve a cached application list or decision.
    if (url.pathname.startsWith('/api/')) return;

    if (request.mode === 'navigate') {
        event.respondWith(networkFirstNavigation(request));
        return;
    }

    event.respondWith(staleWhileRevalidate(request));
});
