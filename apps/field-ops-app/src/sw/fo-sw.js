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
  event.waitUntil(self.clients.claim());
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
  ORDER_LIST_CACHE: 'order-list-cache',
  ORDER_DETAILS_CACHE: 'order-details-cache',
  DISPATCH_NOTE_LIST_CACHE: 'dispatch-note-list-cache',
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
const ORDER_LIST_PATH = '/hub/commerce-v2/orders';
const ORDER_DETAILS_PATH = '/hub/commerce-v2/pofiles/details';
const DISPATCH_NOTE_LIST_PATH = '/invoiceservice/dispatch';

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

registerRoute(
  ({ url, request }) =>
    request.method === 'GET' &&
    url.origin === API_ORIGIN &&
    url.pathname.startsWith(DISPATCH_NOTE_LIST_PATH),
  networkFirstApiHandler(RUNTIME_CACHES.DISPATCH_NOTE_LIST_CACHE)
);

/* ---------------------------------------------------------
 * 6. POST Request Runtime Caching (Generic + Scalable)
 * --------------------------------------------------------- */

/**
 * Map of POST endpoints → cache names.
 * Add new POST endpoints here, no logic changes needed below.
 */
const POST_CACHE_ROUTES = [
  { path: CATALOGUE_PATH, cache: RUNTIME_CACHES.CATALOGUE },
  { path: ORDER_LIST_PATH, cache: RUNTIME_CACHES.ORDER_LIST_CACHE },
  { path: ORDER_DETAILS_PATH, cache: RUNTIME_CACHES.ORDER_DETAILS_CACHE },
];

/**
 * Utility: Determine which POST cache route matches this request.
 */
function getPostCacheFor(url) {
  for (const route of POST_CACHE_ROUTES) {
    console.log('[SW] : Checking route with path : ', route.path, url.pathname);
    if (url.pathname.startsWith(route.path)) {
      console.log('[SW] : Match found for route : ', route.path, url.pathname);
      return route.cache;
    }
  }
  return null;
}

/**
 * Utility: Generate a stable JSON hash for POST bodies.
 */
async function hashRequestBody(req) {
  const bodyText = await req.clone().text();

  let stable = bodyText;
  try {
    const json = JSON.parse(bodyText);
    stable = JSON.stringify(json, Object.keys(json).sort());
  } catch {
    // Non-JSON bodies stay as-is
  }

  const buffer = await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(stable)
  );

  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

/**
 * Core handler for POST caching.
 * Behavior: NetworkFirst with hash-based cache key
 */
async function postCacheHandler(event, cacheName) {
  const req = event.request;
  const url = new URL(req.url);
  const cache = await caches.open(cacheName);

  // Create a deterministic cache key (URL + hash of sorted JSON body)
  const hash = await hashRequestBody(req);
  const cacheKey = new Request(url.toString() + `|body=${hash}`);

  // Attempt cache fallback (NetworkFirst style)
  try {
    const netRes = await fetch(req);
    if (netRes.ok) cache.put(cacheKey, netRes.clone());
    return netRes;
  } catch {
    const cached = await cache.match(cacheKey);
    if (cached) return cached;
    return new Response(JSON.stringify({ error: 'offline' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}

/* ---------------------------------------------------------
 * Fetch Listener for POST Routes
 * --------------------------------------------------------- */
self.addEventListener('fetch', (event) => {
  const req = event.request;

  if (req.method !== 'POST') return;

  const url = new URL(req.url);

  console.log('[SW] : POST request receieved for route : ', url);
  if (url.origin !== API_ORIGIN) return;

  const cacheName = getPostCacheFor(url);
  console.log('[SW] : cache extracted from request url : ', {
    url: url,
    cacheName,
  });
  if (!cacheName) return; // Not a POST route we care about

  event.respondWith(postCacheHandler(event, cacheName));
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
