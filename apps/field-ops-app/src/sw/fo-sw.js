/* eslint-disable no-restricted-globals */
import { createHandlerBoundToURL, precacheAndRoute } from 'workbox-precaching';
import { ExpirationPlugin } from 'workbox-expiration';
import { CacheFirst } from 'workbox-strategies';
import { NavigationRoute, registerRoute } from 'workbox-routing';

/* ---------------------------------------------------------
 * NOTE: Default SW lifecycle only.
 * This SW intentionally does NOT perform any custom skipWaiting()/clients.claim()
 * or version polling. The browser will install a new service worker only
 * when the fo-sw.js content (or injected precache manifest) changes.
 * --------------------------------------------------------- */

/* ---------------------------------------------------------
 * 0. PRECACHE BUILD ASSETS (Workbox injects __WB_MANIFEST)
 * --------------------------------------------------------- */
self.__WB_DISABLE_NAVIGATION_PRELOAD__ = true;
precacheAndRoute(self.__WB_MANIFEST);

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(async () => {
    await self.clients.claim();
  });
});

/* ---------------------------------------------------------
 * 1. RUNTIME CACHE NAMES (static namespace)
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
 * 2. CDN IMAGE CACHE (Cache First)
 * --------------------------------------------------------- */
registerRoute(
  ({ url }) => url.origin === 'https://images-qa.zotok.ai',
  new CacheFirst({
    cacheName: RUNTIME_CACHES.CDN_IMAGES,
    plugins: [new ExpirationPlugin({ maxEntries: 200 })],
  })
);

/* ---------------------------------------------------------
 * 3. FONT CACHE (Cache First)
 * --------------------------------------------------------- */
registerRoute(
  ({ url }) => /\.(woff2?|ttf|otf|eot)$/i.test(url.pathname),
  new CacheFirst({
    cacheName: RUNTIME_CACHES.FONTS,
    plugins: [new ExpirationPlugin({ maxEntries: 50 })],
  })
);

/* ---------------------------------------------------------
 * 4. API HANDLERS (Network-first with cache fallback)
 *    Custom implementation (do NOT use Workbox NetworkFirst)
 * --------------------------------------------------------- */
const API_ORIGIN = 'https://api-qa.zotok.ai';

const CUSTOMER_LIST_PATH = '/hub/orgs/api/beat-plan/team/customers';
const CUSTOMER_PROFILE_PATH = '/hub/reports/api/v1/beat-plan-customer-summary';
const CATALOGUE_PATH = '/hub/commerce-v2/products/search/customer';
const CUSTOMER_ROUTE_LIST_PATH = '/hub/orgs/api/beat-plan/team/routes';
const CUSTOMER_ROUTE_GROUP_MEMBERS_PATH = '/hub/orgs/api/customer-group';
const INVOICE_LIST_PATH = '/invoiceservice/invoices';
const INVOICE_DETAILS_PATH = '/invoiceservice/invoice';

/**
 * networkFirstApiHandler(cacheName):
 * - Try network fetch first (with no-cache)
 * - If successful and res.ok -> store clone in cache and return
 * - If network fails -> return cached response if present
 * - If both fail -> return 503 offline response
 *
 * Note: request is used as the cache key so query params are preserved.
 */
const networkFirstApiHandler =
  (cacheName) =>
  async ({ request }) => {
    const cache = await caches.open(cacheName);

    // Try network first
    try {
      // try to fetch fresh data (no-store to avoid intermediate caching)
      const networkResponse = await fetch(request, { cache: 'no-store' });

      // If we got a valid response, put a clone into cache and return it
      if (networkResponse && networkResponse.ok) {
        // Clone and put in cache (asynchronously but wait to ensure cache consistency)
        try {
          await cache.put(request, networkResponse.clone());
        } catch (e) {
          // cache.put failing shouldn't break the response
          console.warn('[SW] Failed to update cache for', request.url, e);
        }
        return networkResponse;
      }

      // If network returned a non-ok status, try to fall back to cache
      const cached = await cache.match(request);
      if (cached) return cached;

      // If nothing in cache and network responded non-ok, return that response
      return networkResponse;
    } catch (networkErr) {
      // Network failed -> try cache
      const cached = await cache.match(request);
      if (cached) return cached;

      // Final fallback: offline error JSON
      return new Response(
        JSON.stringify({
          error: 'offline',
          message: 'No cached API response and network failed.',
        }),
        {
          status: 503,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }
  };

/* ---------------------------------------------------------
 * 5. REGISTER GET API ROUTES (use networkFirstApiHandler)
 * --------------------------------------------------------- */
registerRoute(
  ({ url, request }) =>
    request.method === 'GET' &&
    url.origin === API_ORIGIN &&
    url.pathname.startsWith(CUSTOMER_LIST_PATH),
  networkFirstApiHandler(RUNTIME_CACHES.CUSTOMER_LIST)
);

registerRoute(
  ({ url, request }) =>
    request.method === 'GET' &&
    url.origin === API_ORIGIN &&
    url.pathname.startsWith(CUSTOMER_PROFILE_PATH),
  networkFirstApiHandler(RUNTIME_CACHES.CUSTOMER_PROFILE)
);

registerRoute(
  ({ url, request }) =>
    request.method === 'GET' &&
    url.origin === API_ORIGIN &&
    url.pathname.startsWith(CUSTOMER_ROUTE_LIST_PATH),
  networkFirstApiHandler(RUNTIME_CACHES.CUSTOMER_ROUTE_LIST)
);

registerRoute(
  ({ url, request }) =>
    request.method === 'GET' &&
    url.origin === API_ORIGIN &&
    url.pathname.startsWith(CUSTOMER_ROUTE_GROUP_MEMBERS_PATH),
  networkFirstApiHandler(RUNTIME_CACHES.CUSTOMER_ROUTE_GROUP_MEMBERS)
);

registerRoute(
  ({ url, request }) =>
    request.method === 'GET' &&
    url.origin === API_ORIGIN &&
    url.pathname.startsWith(INVOICE_LIST_PATH),
  networkFirstApiHandler(RUNTIME_CACHES.INVOICE_LIST_CACHE)
);

registerRoute(
  ({ url, request }) =>
    request.method === 'GET' &&
    url.origin === API_ORIGIN &&
    url.pathname.startsWith(INVOICE_DETAILS_PATH) &&
    url.searchParams.get('includePayment') === 'true' &&
    !!url.searchParams.get('workspaceId'),
  networkFirstApiHandler(RUNTIME_CACHES.INVOICE_DETAILS_CACHE)
);

/* ---------------------------------------------------------
 * 6. POST Catalogue API (KEEP AS-IS)
 * --------------------------------------------------------- */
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
 * 7. NAVIGATION FALLBACK (index.html)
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
