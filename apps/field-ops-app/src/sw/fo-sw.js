/* eslint-disable no-restricted-globals */
import { createHandlerBoundToURL, precacheAndRoute } from 'workbox-precaching';
import { ExpirationPlugin } from 'workbox-expiration';
import { CacheFirst } from 'workbox-strategies';
import { NavigationRoute, registerRoute } from 'workbox-routing';

const REMOTE_VERSION_URL =
  import.meta.env.NX_APP_ENV === 'QA'
    ? 'https://fieldops-qa.zotok.ai/app-version.json'
    : 'https://field-ops-prod.d1z4iif0ldawcr.amplifyapp.com/app-version.json';
console.log('[SW] using remote version url : ', REMOTE_VERSION_URL);
const VERSION_CHECK_INTERVAL = 60 * 1000;

self.__CURRENT_APP_VERSION__ = null; // Set after first fetch
self.__LATEST_DEPLOYED_VERSION__ = null; // Polled from remote

/* ---------------------------------------------------------
 * 1. Poll remote app-version.json (always bypass cache)
 * --------------------------------------------------------- */
async function pollVersion() {
  try {
    const res = await fetch(REMOTE_VERSION_URL, {
      cache: 'no-store',
      headers: { 'cache-control': 'no-cache' },
    });

    if (!res.ok) return;

    const { version: latestVersion } = await res.json();
    console.log('version ', latestVersion);
    self.__LATEST_DEPLOYED_VERSION__ = latestVersion;

    // Initialize version on first run
    if (!self.__CURRENT_APP_VERSION__) {
      self.__CURRENT_APP_VERSION__ = latestVersion;
      return;
    }

    // If new deployment detected → trigger SW replacement
    if (latestVersion !== self.__CURRENT_APP_VERSION__) {
      console.log('[SW] New version detected:', latestVersion);
      self.skipWaiting();
    }
  } catch (err) {
    console.warn('[SW] Version polling failed:', err);
  }
}

// Poll version continuously
setInterval(pollVersion, VERSION_CHECK_INTERVAL);

/* ---------------------------------------------------------
 * 2. INSTALL → immediately activate new SW
 * --------------------------------------------------------- */
self.addEventListener('install', () => {
  console.log('[SW] Installed');
});

/* ---------------------------------------------------------
 * 3. ACTIVATE → claim control + cleanup old caches
 * --------------------------------------------------------- */
self.addEventListener('activate', (event) => {
  console.log(
    '[SW] Activating new service worker with version =',
    self.__LATEST_DEPLOYED_VERSION__
  );

  event.waitUntil(
    (async () => {
      if (!self.__LATEST_DEPLOYED_VERSION__) {
        console.warn('[SW] Activation aborted — version not yet fetched');
        return;
      }

      console.log(
        '[SW] Activating new service worker with version =',
        self.__LATEST_DEPLOYED_VERSION__
      );

      await self.clients.claim();

      self.__CURRENT_APP_VERSION__ = self.__LATEST_DEPLOYED_VERSION__;

      const cacheKeys = await caches.keys();
      for (const key of cacheKeys) {
        await caches.delete(key);
      }

      if (self.__CURRENT_APP_VERSION__) {
        const clients = await self.clients.matchAll({ type: 'window' });
        for (const client of clients) {
          client.postMessage({
            type: 'NEW_VERSION_AVAILABLE',
            version: self.__CURRENT_APP_VERSION__,
          });
        }
        console.log('[SW] Activated & claimed clients.');
      }
    })()
  );
});

/* ---------------------------------------------------------
 * 4. PRECACHE BUILD ASSETS
 * --------------------------------------------------------- */
self.__WB_DISABLE_NAVIGATION_PRELOAD__ = true;
precacheAndRoute(self.__WB_MANIFEST);

/* ---------------------------------------------------------
 * 5. RUNTIME CACHE NAMES (static namespace)
 * --------------------------------------------------------- */
const RUNTIME_CACHES = {
  CDN_IMAGES: 'cdn-image-cache',
  FONTS: 'font-cache',
  CUSTOMER_LIST: 'customer-list-cache',
  CUSTOMER_PROFILE: 'customer-profile-cache',
  CUSTOMER_ROUTE_LIST: 'customer-route-list-cache',
  CUSTOMER_ROUTE_GROUP_MEMBERS: 'customer-route-group-members-cache',
  CATALOGUE: 'catalogue-cache',
  INVOICE_LIST_CACHE: 'invoice-list-cache',
  INVOICE_DETAILS_CACHE: 'invoice-details-cache',
};

/* ---------------------------------------------------------
 * 6. CDN IMAGE CACHE
 * --------------------------------------------------------- */
registerRoute(
  ({ url }) => url.origin === 'https://images-qa.zotok.ai',
  new CacheFirst({
    cacheName: RUNTIME_CACHES.CDN_IMAGES,
    plugins: [new ExpirationPlugin({ maxEntries: 200 })],
  })
);

/* ---------------------------------------------------------
 * 7. FONT CACHE
 * --------------------------------------------------------- */
registerRoute(
  ({ url }) => /\.(woff2?|ttf|otf|eot)$/i.test(url.pathname),
  new CacheFirst({
    cacheName: RUNTIME_CACHES.FONTS,
    plugins: [new ExpirationPlugin({ maxEntries: 50 })],
  })
);

/* ---------------------------------------------------------
 * 8. API HANDLER
 * --------------------------------------------------------- */
const API_ORIGIN = 'https://api-qa.zotok.ai';

const CUSTOMER_LIST_PATH = '/hub/orgs/api/beat-plan/team/customers';
const CUSTOMER_PROFILE_PATH = '/hub/reports/api/v1/beat-plan-customer-summary';
const CATALOGUE_PATH = '/hub/commerce-v2/products/search/customer';
const CUSTOMER_ROUTE_LIST_PATH = '/hub/orgs/api/beat-plan/team/routes';
const CUSTOMER_ROUTE_GROUP_MEMBERS_PATH = '/hub/orgs/api/customer-group';
const INVOICE_LIST_PATH = '/invoiceservice/invoices';
const INVOICE_DETAILS_PATH = '/invoiceservice/invoice';

const cacheFirstApiHandler =
  (cacheName) =>
  async ({ request }) => {
    const cache = await caches.open(cacheName);
    const cached = await cache.match(request);
    if (cached) return cached;

    try {
      const res = await fetch(request);
      if (res.ok) cache.put(request, res.clone());
      return res;
    } catch {
      return new Response(JSON.stringify({ error: 'offline' }), {
        status: 503,
        headers: { 'Content-Type': 'application/json' },
      });
    }
  };

/* GET API Routes */
registerRoute(
  ({ url, request }) =>
    request.method === 'GET' &&
    url.origin === API_ORIGIN &&
    url.pathname.startsWith(CUSTOMER_LIST_PATH),
  cacheFirstApiHandler(RUNTIME_CACHES.CUSTOMER_LIST)
);

registerRoute(
  ({ url, request }) =>
    request.method === 'GET' &&
    url.origin === API_ORIGIN &&
    url.pathname.startsWith(CUSTOMER_PROFILE_PATH),
  cacheFirstApiHandler(RUNTIME_CACHES.CUSTOMER_PROFILE)
);

registerRoute(
  ({ url, request }) =>
    request.method === 'GET' &&
    url.origin === API_ORIGIN &&
    url.pathname.startsWith(CUSTOMER_ROUTE_LIST_PATH),
  cacheFirstApiHandler(RUNTIME_CACHES.CUSTOMER_ROUTE_LIST)
);

registerRoute(
  ({ url, request }) =>
    request.method === 'GET' &&
    url.origin === API_ORIGIN &&
    url.pathname.startsWith(CUSTOMER_ROUTE_GROUP_MEMBERS_PATH),
  cacheFirstApiHandler(RUNTIME_CACHES.CUSTOMER_ROUTE_GROUP_MEMBERS)
);

registerRoute(
  ({ url, request }) =>
    request.method === 'GET' &&
    url.origin === API_ORIGIN &&
    url.pathname.startsWith(INVOICE_LIST_PATH),
  cacheFirstApiHandler(RUNTIME_CACHES.INVOICE_LIST_CACHE)
);

registerRoute(
  ({ url, request }) =>
    request.method === 'GET' &&
    url.origin === API_ORIGIN &&
    url.pathname.startsWith(INVOICE_DETAILS_PATH) &&
    url.searchParams.get('includePayment') === 'true' &&
    !!url.searchParams.get('workspaceId'),
  cacheFirstApiHandler(RUNTIME_CACHES.INVOICE_DETAILS_CACHE)
);

/* POST Catalogue API */
self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);

  if (
    req.method !== 'POST' ||
    url.origin !== API_ORIGIN ||
    !url.pathname.startsWith(CATALOGUE_PATH)
  )
    return;

  event.respondWith(
    (async () => {
      const cache = await caches.open(RUNTIME_CACHES.CATALOGUE);
      const bodyText = await req.clone().text();

      let stable = bodyText;
      try {
        const parsed = JSON.parse(bodyText);
        stable = JSON.stringify(parsed, Object.keys(parsed).sort());
      } catch {}

      const hashBuffer = await crypto.subtle.digest(
        'SHA-256',
        new TextEncoder().encode(stable)
      );
      const hashHex = Array.from(new Uint8Array(hashBuffer))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');

      const cacheKey = new Request(url.toString() + '|body=' + hashHex);

      const cached = await cache.match(cacheKey);
      if (cached) return cached;

      try {
        const res = await fetch(req);
        if (res.ok) cache.put(cacheKey, res.clone());
        return res;
      } catch {
        return new Response(JSON.stringify({ error: 'offline' }), {
          status: 503,
        });
      }
    })()
  );
});

/* ---------------------------------------------------------
 * Navigation Fallback (index.html)
 * --------------------------------------------------------- */
const handler = createHandlerBoundToURL('/index.html');

registerRoute(
  new NavigationRoute(handler, {
    denylist: [
      /\/api\//,
      /\/hub\//,
      /sockjs-node/,
      /__vite_ping/,
      /\/assets\//,
    ],
  })
);
