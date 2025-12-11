/* eslint-disable no-restricted-globals */
import { createHandlerBoundToURL, precacheAndRoute } from 'workbox-precaching';
import { ExpirationPlugin } from 'workbox-expiration';
import { CacheFirst } from 'workbox-strategies';
import { NavigationRoute, registerRoute } from 'workbox-routing';
import { APP_VERSION } from '../app-version';
// import { offlineFallback } from 'workbox-recipes';

/* ------------------------------------------
 * 0. RUNTIME CACHES
 * ------------------------------------------ */
const RUNTIME_CACHES = {
  CDN_IMAGES: 'cdn-image-cache',
  FONTS: 'font-cache',
  CUSTOMER_LIST: 'customer-list-cache',
  CUSTOMER_PROFILE: 'customer-profile-summary-cache',
  CUSTOMER_ROUTE_LIST: 'customer-route-list-cache',
  CUSTOMER_ROUTE_GROUP_MEMBERS: 'customer-route-group-members-cache',
  CATALOGUE: 'catalogue-cache',
  INVOICE_LIST_CACHE: 'invoice-list-cache',
  INVOICE_DETAILS_CACHE: 'invoice-details-cache',
};

/* ------------------------------------------
 * 1. INSTALL
 * ------------------------------------------ */
self.addEventListener('install', () => {
  self.skipWaiting();
});

/* ------------------------------------------
 * 2. ALLOW CLIENT TO TRIGGER SKIP_WAITING
 * ------------------------------------------ */
self.addEventListener('message', async (event) => {
  if (event.data?.type === 'REQUEST_VERSION') {
    console.log(
      '[Fo-SW] : app_version from current active service worker : ',
      APP_VERSION
    );
    event.waitUntil(
      (async () => {
        const clients = await self.clients.matchAll({ type: 'window' });
        for (const client of clients) {
          client.postMessage({
            type: 'NEW_VERSION_READY',
            version: APP_VERSION,
          });
        }
      })()
    );
  }
});

/* ------------------------------------------
 * 3. ACTIVATE — claim clients + notify version
 * ------------------------------------------ */
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      await self.clients.claim();

      // Notify all controlled windows that a new version is ready
      const clients = await self.clients.matchAll({ type: 'window' });
      clients.forEach((client) => {
        console.log('[Fo-SW] : app_version from fo-sw.js : ', APP_VERSION);
        client.postMessage({
          type: 'NEW_VERSION_READY',
          version: APP_VERSION,
        });
      });
    })()
  );
});
/* ------------------------------------------
 * 4. PRECACHE BUILD FILES
 * ------------------------------------------ */
self.__WB_DISABLE_NAVIGATION_PRELOAD__ = true;
precacheAndRoute(self.__WB_MANIFEST);

/* ------------------------------------------
 * 5. CDN IMAGE CACHE
 * ------------------------------------------ */
registerRoute(
  ({ url }) => url.origin === 'https://images-qa.zotok.ai',
  new CacheFirst({
    cacheName: RUNTIME_CACHES.CDN_IMAGES,
    plugins: [new ExpirationPlugin({ maxEntries: 200 })],
  })
);

/* ------------------------------------------
 * 6. FONT CACHE
 * ------------------------------------------ */
registerRoute(
  ({ url, request }) => url.pathname.match(/\.(woff2?|ttf|otf|eot)$/i),
  new CacheFirst({
    cacheName: RUNTIME_CACHES.FONTS,
    plugins: [
      new ExpirationPlugin({
        maxEntries: 50,
        maxAgeSeconds: 60 * 60 * 24 * 60,
      }),
    ],
  })
);

/* ------------------------------------------
 * 7. API CONSTANTS (NO TRAILING SLASHES)
 * ------------------------------------------ */
const API_ORIGIN = 'https://api-qa.zotok.ai';

const CUSTOMER_LIST_PATH = '/hub/orgs/api/beat-plan/team/customers';
const CUSTOMER_PROFILE_PATH = '/hub/reports/api/v1/beat-plan-customer-summary';
const CATALOGUE_PATH = '/hub/commerce-v2/products/search/customer';
const CUSTOMER_ROUTE_LIST_PATH = '/hub/orgs/api/beat-plan/team/routes';
const CUSTOMER_ROUTE_GROUP_MEMBERS_PATH = '/hub/orgs/api/customer-group';
const INVOICE_LIST_PATH = '/invoiceservice/invoices';
const INVOICE_DETAILS_PATH = '/invoiceservice/invoice/';

/* ------------------------------------------
 * 8. API CacheFirst Handler
 * ------------------------------------------ */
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
      return new Response(
        JSON.stringify({
          error: 'offline',
          message: 'No cached API response.',
        }),
        { status: 503, headers: { 'Content-Type': 'application/json' } }
      );
    }
  };

/* ------------------------------------------
 * 9. GET API ROUTES
 * ------------------------------------------ */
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
    url.searchParams?.length > 0,
  cacheFirstApiHandler(RUNTIME_CACHES.INVOICE_DETAILS_CACHE)
);

/* ------------------------------------------
 * 10. POST Catalogue API Cache
 * ------------------------------------------ */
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
        const obj = JSON.parse(bodyText);
        stable = JSON.stringify(obj, Object.keys(obj).sort());
      } catch {}

      const hash = await crypto.subtle.digest(
        'SHA-256',
        new TextEncoder().encode(stable)
      );
      const hex = Array.from(new Uint8Array(hash))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');

      const cacheKey = new Request(url.toString() + '|body=' + hex);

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

/* ------------------------------------------
 * 11. Navigation Route (NO reload loop)
 * ------------------------------------------ */
// offlineFallback({
//   pageFallback: '/index.html',
// });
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
