/* eslint-disable no-restricted-globals */
import { precacheAndRoute } from 'workbox-precaching';
import { registerRoute } from 'workbox-routing';
import { CacheFirst, StaleWhileRevalidate } from 'workbox-strategies';
import { ExpirationPlugin } from 'workbox-expiration';

/**
 * -------------------------------------------------------------------
 * 0. Force SW to activate immediately and take control of all clients
 * -------------------------------------------------------------------
 */

// Activate the new SW immediately, without waiting for old SW to be released
self.skipWaiting();

// Ensure this SW controls all pages immediately after activation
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
 * -------------------------------------------------------------------
 * 2. Image cache
 * -------------------------------------------------------------------
 */
registerRoute(
  ({ request }) => request.destination === 'image',
  new CacheFirst({
    cacheName: 'image-cache',
    plugins: [new ExpirationPlugin({ maxEntries: 50 })],
  })
);

/**
 * -------------------------------------------------------------------
 * 3. Font cache
 * -------------------------------------------------------------------
 */
registerRoute(
  ({ request }) =>
    request.destination === 'font' ||
    /\.(woff2?|ttf|otf|eot)$/i.test(request.url),

  new CacheFirst({
    cacheName: 'font-cache',
    plugins: [
      new ExpirationPlugin({
        maxEntries: 30,
        maxAgeSeconds: 60 * 60 * 24 * 30, // 30 days
      }),
    ],
  })
);

/**
 * -------------------------------------------------------------------
 * 4. API CONSTANTS
 * -------------------------------------------------------------------
 */
const API_ORIGIN = 'https://api-qa.zotok.ai';

const CUSTOMER_LIST_PATH = '/hub/orgs/api/beat-plan/team/customers/';
const CATALOGUE_PATH = '/hub/commerce-v2/products/search/customer/';
const CUSTOMER_PROFILE_PATH = '/hub/reports/api/v1/beat-plan-customer-summary/';

/**
 * -------------------------------------------------------------------
 * 5. Customer list - GET - pagination-safe
 * -------------------------------------------------------------------
 */
registerRoute(
  ({ url, request }) => {
    return (
      request.method === 'GET' &&
      url.origin === API_ORIGIN &&
      url.pathname.startsWith(CUSTOMER_LIST_PATH)
    );
  },
  new StaleWhileRevalidate({
    cacheName: 'customer-list-cache',
    plugins: [
      new ExpirationPlugin({
        maxEntries: 50,
        maxAgeSeconds: 60 * 60 * 24,
      }),
    ],
  })
);

/**
 * -------------------------------------------------------------------
 * 6. Catalogue API - POST - pagination-safe
 * -------------------------------------------------------------------
 */
registerRoute(
  ({ url, request }) => {
    return (
      request.method === 'POST' &&
      url.origin === API_ORIGIN &&
      url.pathname.startsWith(CATALOGUE_PATH)
    );
  },
  new CacheFirst({
    cacheName: 'catalogue-cache',
    plugins: [
      new ExpirationPlugin({
        maxEntries: 200,
        maxAgeSeconds: 60 * 60 * 24,
      }),
    ],
  }),
  'POST'
);

/**
 * -------------------------------------------------------------------
 * 7. Customer Profile Summary Api
 * -------------------------------------------------------------------
 */
self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);

  const isCataloguePost =
    req.method === 'POST' &&
    url.origin === API_ORIGIN &&
    url.pathname.startsWith(CATALOGUE_PATH);

  const isCustomerProfilePost =
    req.method === 'POST' &&
    url.origin === API_ORIGIN &&
    url.pathname.startsWith(CUSTOMER_PROFILE_PATH);

  if (!isCataloguePost && !isCustomerProfilePost) return;

  const cacheName = isCataloguePost
    ? 'catalogue-cache'
    : 'customer-profile-cache';

  event.respondWith(
    (async () => {
      const cache = await caches.open(cacheName);

      const clonedRequest = req.clone();
      const bodyText = await clonedRequest.text();

      const stableBody = JSON.stringify(
        JSON.parse(bodyText),
        Object.keys(JSON.parse(bodyText)).sort()
      );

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

      const cached = await cache.match(cacheKey);
      if (cached) return cached;

      try {
        const response = await fetch(req);

        // Clone and store under GET-compatible key
        cache.put(cacheKey, response.clone());
        console.log('[service worker] : cache : ', cache);

        return response;
      } catch (err) {
        // 3. Offline fallback: No cache
        return new Response(
          JSON.stringify({
            error: 'offline',
            message:
              'Network request failed and no cached POST response was found.',
          }),
          {
            status: 503,
            headers: { 'Content-Type': 'application/json' },
          }
        );
      }
    })()
  );
});

/**
 * -------------------------------------------------------------------
 * 8. Navigation fallback
 * -------------------------------------------------------------------
 */
self.addEventListener('fetch', (event) => {
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request).catch(() => caches.match('/offline.html'))
    );
  }
});
