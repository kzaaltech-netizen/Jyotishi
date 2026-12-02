// Jyotishly service worker.
//
// Purpose: make the web app installable (Android/Chrome's install prompt
// requires a registered service worker with a fetch handler, on top of the
// manifest Jyotishly already ships at /site.webmanifest) and give it basic
// offline resilience. This intentionally does NOT precache a build manifest
// — Vite's hashed asset filenames make a correct precache list a build-time
// concern, and that's more machinery than this app needs right now. Instead
// it caches opportunistically as pages are visited ("runtime caching").
//
// Rules this worker follows, in order of importance:
//   1. Never cache anything under /api/ — token balances, auth, chart data,
//      and AI chat responses must always come from the network. Caching
//      any of these would silently show stale balances or stale answers.
//   2. Same-origin static assets (Vite's hashed JS/CSS/images) are
//      cache-first — their filenames change when their content changes, so
//      a cache-first strategy can never serve a stale file.
//   3. Navigations (HTML page loads) are network-first with a cached
//      fallback, so a user offline still gets the last shell they loaded
//      instead of the browser's own "no internet" page.
//   4. Cross-origin requests (Google Fonts, the external astrology/AI
//      providers, etc.) are left alone entirely — this worker never
//      intercepts them.
//
// Bump CACHE_VERSION on any change to this file's caching behavior so old
// clients clean up the previous cache on their next activate.
const CACHE_VERSION = 'jyotishly-v1';

self.addEventListener('install', (event) => {
  // Activate this worker as soon as it finishes installing, rather than
  // waiting for all open tabs to close. Trade-off: a user with the app
  // already open can start getting responses from a newer worker mid
  // session; acceptable here since nothing in the cached-asset strategy
  // below can serve genuinely incompatible content (hashed filenames).
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      await Promise.all(
        names
          .filter((name) => name.startsWith('jyotishly-') && name !== CACHE_VERSION)
          .map((name) => caches.delete(name))
      );
      await self.clients.claim();
    })()
  );
});

function isApiRequest(url) {
  return url.pathname.startsWith('/api/');
}

function isSameOrigin(url) {
  return url.origin === self.location.origin;
}

async function networkFirstForNavigation(request) {
  const cache = await caches.open(CACHE_VERSION);
  try {
    const response = await fetch(request);
    // Only cache successful, same-origin HTML responses.
    if (response && response.ok) {
      cache.put(request, response.clone());
    }
    return response;
  } catch (err) {
    const cached = await cache.match(request);
    if (cached) return cached;
    // Last resort: the cached app shell, if this exact route was never
    // visited before while online.
    const shell = await cache.match('/');
    if (shell) return shell;
    throw err;
  }
}

async function cacheFirstForStaticAsset(request) {
  const cache = await caches.open(CACHE_VERSION);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response && response.ok) {
    cache.put(request, response.clone());
  }
  return response;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return; // never touch POST/PUT/DELETE etc.

  const url = new URL(request.url);

  if (!isSameOrigin(url)) return; // rule 4: leave cross-origin requests alone
  if (isApiRequest(url)) return; // rule 1: never intercept /api/

  if (request.mode === 'navigate') {
    event.respondWith(networkFirstForNavigation(request));
    return;
  }

  // Static, same-origin asset (JS/CSS/images/fonts served by this app).
  event.respondWith(cacheFirstForStaticAsset(request));
});

// ─── Push notifications (daily re-engagement) ────────────────────────────────
// The payload is the small JSON object server/src/services/push.js sends:
// { title, body, url, tag }. `tag` collapses a day's notification into one
// (re-showing it just updates the existing one instead of stacking a second),
// and `data.url` is what notificationclick below opens.
self.addEventListener('push', (event) => {
  let payload = {};
  try {
    payload = event.data ? event.data.json() : {};
  } catch {
    payload = { title: 'Jyotishly', body: event.data ? event.data.text() : '' };
  }
  const { title = 'Jyotishly', body = '', url = '/', tag = 'jyotishly-notification' } = payload;

  event.waitUntil(
    self.registration.showNotification(title, {
      body,
      tag,
      icon: '/icon-192.png',
      badge: '/icon-192.png',
      data: { url },
    })
  );
});

// Focus an already-open tab on the target page when possible, rather than
// always opening a brand new one.
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = event.notification.data?.url || '/';

  event.waitUntil(
    (async () => {
      const clientsList = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      const target = new URL(targetUrl, self.location.origin).href;
      for (const client of clientsList) {
        if (client.url === target && 'focus' in client) return client.focus();
      }
      const existing = clientsList.find((c) => 'focus' in c);
      if (existing) {
        await existing.focus();
        if ('navigate' in existing) return existing.navigate(target);
      }
      return self.clients.openWindow(target);
    })()
  );
});
