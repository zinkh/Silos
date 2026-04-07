// ============================================================
// ArchiManager — Service Worker
// Stratégie :
//   • CDN assets (Tailwind, FA, Axios, Chart.js…) → Cache-First
//   • API /api/*                                   → Network-First  (fallback cache)
//   • App shell /                                  → Network-First  (fallback cache)
// ============================================================

const CACHE_VERSION = 'archimanager-v1';
const CACHE_STATIC  = `${CACHE_VERSION}-static`;
const CACHE_API     = `${CACHE_VERSION}-api`;
const CACHE_CDN     = `${CACHE_VERSION}-cdn`;

// Ressources à pré-cacher à l'installation
const PRECACHE_URLS = [
  '/',
  '/favicon.svg',
  '/manifest.json',
];

// Domaines CDN à mettre en cache automatiquement
const CDN_HOSTS = [
  'cdn.tailwindcss.com',
  'cdn.jsdelivr.net',
  'fonts.googleapis.com',
  'fonts.gstatic.com',
];

// ─── Install ────────────────────────────────────────────────
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_STATIC).then((cache) => {
      return cache.addAll(PRECACHE_URLS);
    }).then(() => self.skipWaiting())
  );
});

// ─── Activate (purge old caches) ────────────────────────────
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys
          .filter((k) => k.startsWith('archimanager-') && !k.startsWith(CACHE_VERSION))
          .map((k) => caches.delete(k))
      );
    }).then(() => self.clients.claim())
  );
});

// ─── Fetch ──────────────────────────────────────────────────
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Ignorer les requêtes non-HTTP
  if (!url.protocol.startsWith('http')) return;

  // 1. CDN assets → Cache-First
  if (CDN_HOSTS.some((h) => url.hostname.includes(h))) {
    event.respondWith(cacheFirst(request, CACHE_CDN));
    return;
  }

  // 2. API calls → Network-First avec fallback cache
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(networkFirst(request, CACHE_API));
    return;
  }

  // 3. App shell & static assets → Network-First avec fallback /
  event.respondWith(networkFirstWithFallback(request, CACHE_STATIC));
});

// ─── Stratégies ─────────────────────────────────────────────

/** Cache-First : renvoie le cache si dispo, sinon fetch + met en cache */
async function cacheFirst(request, cacheName) {
  const cached = await caches.match(request);
  if (cached) return cached;
  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(cacheName);
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    return new Response('Ressource non disponible hors-ligne.', { status: 503 });
  }
}

/** Network-First : tente le réseau, met en cache, fallback cache */
async function networkFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  try {
    const response = await fetch(request);
    if (response.ok) {
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    const cached = await cache.match(request);
    if (cached) return cached;
    return new Response(
      JSON.stringify({ error: 'Hors-ligne — données du cache épuisées', offline: true }),
      { status: 503, headers: { 'Content-Type': 'application/json' } }
    );
  }
}

/** Network-First avec fallback sur l'app shell (/) */
async function networkFirstWithFallback(request, cacheName) {
  const cache = await caches.open(cacheName);
  try {
    const response = await fetch(request);
    if (response.ok) {
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    const cached = await cache.match(request);
    if (cached) return cached;
    // Fallback : renvoyer le shell principal
    const shell = await cache.match('/');
    if (shell) return shell;
    return new Response('<h1>ArchiManager — Mode hors-ligne</h1><p>L\'application se chargera dès le retour de la connexion.</p>', {
      status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' }
    });
  }
}

// ─── Message : force update ──────────────────────────────────
self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});
