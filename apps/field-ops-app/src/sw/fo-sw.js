/* eslint-disable no-restricted-globals */
import { precacheAndRoute } from 'workbox-precaching';
import { ExpirationPlugin } from 'workbox-expiration';
import { CacheFirst } from 'workbox-strategies';
import { NavigationRoute, registerRoute } from 'workbox-routing';
import { APP_VERSION } from '../app-version';

/**
 * -------------------------------------------------------------------
 * 0. Runtime cache names (NOT versioned, so API cache survives releases)
 * -------------------------------------------------------------------
 */
const RUNTIME_CACHES = {
  CDN_IMAGES: `cdn-image-cache`,
  FONTS: `font-cache`,
  CUSTOMER_LIST: `customer-list-cache`,
  CUSTOMER_PROFILE: `customer-profile-summary-cache`,
  CUSTOMER_ROUTE_LIST: `customer-route-list-cache`,
  CUSTOMER_ROUTE_GROUP_MEMBERS: `customer-route-group-members-cache`,
  CATALOGUE: `catalogue-cache`,
};

/**
 * -------------------------------------------------------------------
 * 1. Activate immediately & take control
 * -------------------------------------------------------------------
 */
self.skipWaiting();

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      // Do NOT delete runtime caches here → keep offline data across deploys.
      // Workbox will manage its own precache caches (workbox-precache-*)

      await self.clients.claim();

      // Notify all controlled clients that a new SW (and build) is ready
      const clientList = await self.clients.matchAll({ type: 'window' });
      clientList.forEach((client) => {
        client.postMessage({
          type: 'NEW_VERSION_READY',
          version: APP_VERSION,
        });
      });
    })()
  );
});

/**
 * -------------------------------------------------------------------
 * 2. Precache build assets (JS, CSS, HTML, etc.)
 * -------------------------------------------------------------------
 */

// Optional: disable navigation preload
// @ts-ignore
self.__WB_DISABLE_NAVIGATION_PRELOAD__ = true;

// Injected by VitePWA / Workbox at build time
precacheAndRoute(self.__WB_MANIFEST);

/**
 * -------------------------------------------------------------------
 * 3. CDN image cache (external images)
 * -------------------------------------------------------------------
 */
registerRoute(
  ({ url }) => url.origin === 'https://images-qa.zotok.ai',
  new CacheFirst({
    cacheName: RUNTIME_CACHES.CDN_IMAGES,
    plugins: [
      new ExpirationPlugin({
        maxEntries: 200,
        maxAgeSeconds: 30 * 24 * 60 * 60, // 30 days
      }),
    ],
  })
);

/**
 * -------------------------------------------------------------------
 * 4. Font assets cache
 * -------------------------------------------------------------------
 */
registerRoute(
  ({ url }) => /\.(woff2?|ttf|otf|eot)(\?.*)?$/i.test(url.href),
  new CacheFirst({
    cacheName: RUNTIME_CACHES.FONTS,
    plugins: [
      new ExpirationPlugin({
        maxEntries: 50,
        maxAgeSeconds: 60 * 24 * 60 * 60, // 60 days
      }),
    ],
  })
);

/**
 * -------------------------------------------------------------------
 * 5. API constants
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
 * 6. Utility: true CacheFirst handler for GET APIs
 * -------------------------------------------------------------------
 */
const cacheFirstApiHandler =
  (cacheName) =>
  async ({ request }) => {
    const cache = await caches.open(cacheName);

    // 1. Try cache first
    const cached = await cache.match(request);
    if (cached) {
      return cached;
    }

    // 2. Fallback to network and cache if successful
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
 * 7. Customer list GET – cache first
 * -------------------------------------------------------------------
 */
registerRoute(
  ({ url, request }) =>
    request.method === 'GET' &&
    url.origin === API_ORIGIN &&
    url.pathname.startsWith(CUSTOMER_LIST_PATH),
  cacheFirstApiHandler(RUNTIME_CACHES.CUSTOMER_LIST),
  'GET'
);

/**
 * -------------------------------------------------------------------
 * 8. Customer profile GET – cache first
 * -------------------------------------------------------------------
 */
registerRoute(
  ({ url, request }) =>
    request.method === 'GET' &&
    url.origin === API_ORIGIN &&
    url.pathname.startsWith(CUSTOMER_PROFILE_PATH),
  cacheFirstApiHandler(RUNTIME_CACHES.CUSTOMER_PROFILE),
  'GET'
);

/**
 * -------------------------------------------------------------------
 * 9. Customer route list GET – cache first
 * -------------------------------------------------------------------
 */
registerRoute(
  ({ url, request }) =>
    request.method === 'GET' &&
    url.origin === API_ORIGIN &&
    url.pathname.startsWith(CUSTOMER_ROUTE_LIST_PATH),
  cacheFirstApiHandler(RUNTIME_CACHES.CUSTOMER_ROUTE_LIST),
  'GET'
);

/**
 * -------------------------------------------------------------------
 * 10. Customer route group members GET – cache first
 * -------------------------------------------------------------------
 */
registerRoute(
  ({ url, request }) =>
    request.method === 'GET' &&
    url.origin === API_ORIGIN &&
    url.pathname.startsWith(CUSTOMER_ROUTE_GROUP_MEMBERS_PATH),
  cacheFirstApiHandler(RUNTIME_CACHES.CUSTOMER_ROUTE_GROUP_MEMBERS),
  'GET'
);

/**
 * -------------------------------------------------------------------
 * 11. Catalogue POST – body-hash cache
 * -------------------------------------------------------------------
 */
self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);

  const isCataloguePost =
    req.method === 'POST' &&
    url.origin === API_ORIGIN &&
    url.pathname.startsWith(CATALOGUE_PATH);

  if (!isCataloguePost) {
    return;
  }

  event.respondWith(
    (async () => {
      const cacheName = RUNTIME_CACHES.CATALOGUE;
      const cache = await caches.open(cacheName);

      const clonedRequest = req.clone();
      const bodyText = await clonedRequest.text();

      // Stabilize JSON body for hashing
      let stableBody = bodyText;
      try {
        const parsed = JSON.parse(bodyText);
        const sortedKeys = Object.keys(parsed).sort();
        stableBody = JSON.stringify(parsed, sortedKeys);
      } catch {
        // non-JSON: keep as-is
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

      // 2. Network and cache if ok
      try {
        const response = await fetch(req);
        if (response && response.ok) {
          cache.put(cacheKey, response.clone());
        }
        return response;
      } catch {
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
});

/**
 * -------------------------------------------------------------------
 * 12. SPA navigation route – fresh index when online, cached when offline
 * -------------------------------------------------------------------
 *
 * Workbox precache keeps the JS/CSS updated based on content hashes.
 * Here we only ensure index.html is revalidated when online.
 */
const navigationHandler = async () => {
  try {
    // HEAD ensures browser revalidates index.html
    await fetch('/index.html', { method: 'HEAD', cache: 'reload' });
    // Then load the latest index.html
    return await fetch('/index.html');
  } catch {
    // Offline → fallback to precached index.html
    const cached = await caches.match('/index.html');
    if (cached) return cached;

    return new Response('You are offline.', {
      status: 503,
      headers: { 'Content-Type': 'text/plain' },
    });
  }
};

registerRoute(
  new NavigationRoute(navigationHandler, {
    denylist: [
      /\/api\//,
      /\/hub\//,
      /\/sockjs-node\//,
      /\/__vite_ping/,
      /\/assets\//,
    ],
  })
);
