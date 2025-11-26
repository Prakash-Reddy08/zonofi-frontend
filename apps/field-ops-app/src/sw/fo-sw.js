/* eslint-disable no-restricted-globals */
import { precacheAndRoute } from 'workbox-precaching';
import { ExpirationPlugin } from 'workbox-expiration';
import { CacheFirst } from 'workbox-strategies';
import { NavigationRoute, registerRoute } from 'workbox-routing';
import { createHandlerBoundToURL } from 'workbox-precaching';

/**
 * -------------------------------------------------------------------
 * 0. Activate immediately & take control
 * -------------------------------------------------------------------
 */
self.skipWaiting();

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

/**
 * -------------------------------------------------------------------
 * 1. Precache build assets
 * -------------------------------------------------------------------
 */
precacheAndRoute(self.__WB_MANIFEST);

/**
 * CDN cache
 */
registerRoute(
  ({ url }) => url.origin === 'https://images-qa.zono.digital', // CDN
  new CacheFirst({
    cacheName: 'cdn-image-cache',
    plugins: [
      new ExpirationPlugin({
        maxEntries: 200,
        maxAgeSeconds: 30 * 24 * 60 * 60, // 30 days
      }),
    ],
  })
);

/**
 * Font assets cache
 */
registerRoute(
  ({ url }) => /\.(woff2?|ttf|otf|eot)(\?.*)?$/i.test(url.href),
  new CacheFirst({
    cacheName: 'font-cache',
    plugins: [
      new ExpirationPlugin({
        maxEntries: 50,
        maxAgeSeconds: 60 * 86400,
      }),
    ],
  })
);

/**
 * -------------------------------------------------------------------
 * 2. Constants
 * -------------------------------------------------------------------
 */
const API_ORIGIN = 'https://api-qa.zotok.ai';

const CUSTOMER_LIST_PATH = '/hub/orgs/api/beat-plan/team/customers/';
const CUSTOMER_PROFILE_PATH = '/hub/reports/api/v1/beat-plan-customer-summary';
const CATALOGUE_PATH = '/hub/commerce-v2/products/search/customer/';
const CUSTOMER_ROUTE_LIST_PATH = '/hub/orgs/api/beat-plan/team/routes/';
const CUSTOMER_ROUTE_GROUP_MEMBERS_PATH = '/hub/orgs/api/customer-group/';

/**
 * -------------------------------------------------------------------
 * 3. Utility: manual CacheFirst handler for GET APIs
 * -------------------------------------------------------------------
 */
const cacheFirstApiHandler =
  (cacheName) =>
  async ({ request }) => {
    const cache = await caches.open(cacheName);

    // 1. Try cache first
    const cached = await cache.match(request);
    if (cached) {
      return cached; // do NOT touch network if cached exists
    }

    // 2. No cache → try network and cache if successful
    try {
      const response = await fetch(request);
      if (response && response.ok) {
        cache.put(request, response.clone());
      }
      return response;
    } catch (err) {
      // 3. Offline and no cache
      return new Response(
        JSON.stringify({
          error: 'offline',
          message: 'No cached data and network unavailable.',
        }),
        {
          status: 503,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }
  };

/**
 * -------------------------------------------------------------------
 * 4. Customer list GET – true CacheFirst (no network if cached)
 * -------------------------------------------------------------------
 */
registerRoute(
  ({ url, request }) =>
    request.method === 'GET' &&
    url.origin === API_ORIGIN &&
    url.pathname.startsWith(CUSTOMER_LIST_PATH),
  cacheFirstApiHandler('customer-list-cache'),
  'GET'
);

/**
 * -------------------------------------------------------------------
 * 5. Customer profile GET – true CacheFirst (no network if cached)
 * -------------------------------------------------------------------
 */
registerRoute(
  ({ url, request }) =>
    request.method === 'GET' &&
    url.origin === API_ORIGIN &&
    url.pathname.startsWith(CUSTOMER_PROFILE_PATH),
  cacheFirstApiHandler('customer-profile-summary-cache'),
  'GET'
);

/**
 * -------------------------------------------------------------------
 * 6. Customer route list GET – true CacheFirst (no network if cached)
 * -------------------------------------------------------------------
 */
registerRoute(
  ({ url, request }) =>
    request.method === 'GET' &&
    url.origin === API_ORIGIN &&
    url.pathname.startsWith(CUSTOMER_ROUTE_LIST_PATH),
  cacheFirstApiHandler('customer-route-list-cache'),
  'GET'
);

/**
 * -------------------------------------------------------------------
 * 7. Customer route group members GET – true CacheFirst (no network if cached)
 * -------------------------------------------------------------------
 */
registerRoute(
  ({ url, request }) =>
    request.method === 'GET' &&
    url.origin === API_ORIGIN &&
    url.pathname.startsWith(CUSTOMER_ROUTE_GROUP_MEMBERS_PATH),
  cacheFirstApiHandler('customer-route-group-members-cache'),
  'GET'
);

/**
 * -------------------------------------------------------------------
 * 8. Catalogue POST – body-hash cache
 * -------------------------------------------------------------------
 */
self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);

  const isCataloguePost =
    req.method === 'POST' &&
    url.origin === API_ORIGIN &&
    url.pathname.startsWith(CATALOGUE_PATH);

  if (isCataloguePost) {
    event.respondWith(
      (async () => {
        const cacheName = 'catalogue-cache';
        const cache = await caches.open(cacheName);

        const clonedRequest = req.clone();
        const bodyText = await clonedRequest.text();

        // Make body deterministic
        let stableBody = bodyText;
        try {
          const parsed = JSON.parse(bodyText);
          const sortedKeys = Object.keys(parsed).sort();
          stableBody = JSON.stringify(parsed, sortedKeys);
        } catch (_) {
          // if body is not JSON, keep as-is
        }

        const hashBuffer = await crypto.subtle.digest(
          'SHA-256',
          new TextEncoder().encode(stableBody)
        );
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const bodyHash = hashArray
          .map((b) => b.toString(16).padStart(2, '0'))
          .join('');

        const cacheKeyUrl = `${url.toString()}|bodyHash=${bodyHash}`;
        const cacheKey = new Request(cacheKeyUrl, { method: 'GET' });

        // 1. Try cache first
        const cached = await cache.match(cacheKey);
        if (cached) return cached;

        // 2. Try network; if ok, cache it
        try {
          const response = await fetch(req);
          if (response && response.ok) {
            cache.put(cacheKey, response.clone());
          }
          return response;
        } catch (err) {
          // 3. Offline and no cached POST
          return new Response(
            JSON.stringify({
              error: 'offline',
              message:
                'Network request failed and no cached catalogue response was found.',
            }),
            {
              status: 503,
              headers: { 'Content-Type': 'application/json' },
            }
          );
        }
      })()
    );

    return;
  }
  // All other requests fall back to network
});

/**
 * registers navigation route after precache is ready and handle offline serving of index.html
 */
const handler = createHandlerBoundToURL('/index.html');

// Register App-Shell route for all navigation requests
registerRoute(
  new NavigationRoute(handler, {
    denylist: [
      /\/api\//, // do NOT treat API as navigations
      /\/hub\//, // backend routes
    ],
  })
);
