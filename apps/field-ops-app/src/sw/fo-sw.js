/* eslint-disable no-restricted-globals */
import { precacheAndRoute } from 'workbox-precaching';
import { ExpirationPlugin } from 'workbox-expiration';
import { CacheFirst } from 'workbox-strategies';
import { NavigationRoute, registerRoute } from 'workbox-routing';
import { createHandlerBoundToURL } from 'workbox-precaching';
import { APP_VERSION } from '../app-version';

/**
 * -------------------------------------------------------------------
 * 0. Runtime cache names (versioned)
 * -------------------------------------------------------------------
 */
const RUNTIME_CACHES = {
  CDN_IMAGES: `cdn-image-cache-${APP_VERSION}`,
  FONTS: `font-cache-${APP_VERSION}`,
  CUSTOMER_LIST: `customer-list-cache-${APP_VERSION}`,
  CUSTOMER_PROFILE: `customer-profile-summary-cache-${APP_VERSION}`,
  CUSTOMER_ROUTE_LIST: `customer-route-list-cache-${APP_VERSION}`,
  CUSTOMER_ROUTE_GROUP_MEMBERS: `customer-route-group-members-cache-${APP_VERSION}`,
  CATALOGUE: `catalogue-cache-${APP_VERSION}`,
};

const RUNTIME_CACHE_SET = new Set(Object.values(RUNTIME_CACHES));

/**
 * -------------------------------------------------------------------
 * 1. Activate immediately & take control
 * -------------------------------------------------------------------
 */
self.skipWaiting();

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      // Delete old runtime caches (keep workbox precache caches)
      const keys = await caches.keys();

      await Promise.all(
        keys.map((key) => {
          // Ignore workbox precache caches – Workbox manages them
          if (key.startsWith('workbox-precache')) return undefined;

          // Remove any runtime cache that is not from this APP_VERSION
          if (!RUNTIME_CACHE_SET.has(key)) {
            return caches.delete(key);
          }

          return undefined;
        })
      );

      // Claim clients so new SW controls all open tabs
      await self.clients.claim();

      // Optional: force reload all controlled windows so they use the new assets
      const clients = await self.clients.matchAll({ type: 'window' });
      clients.forEach((client) => {
        client.navigate(client.url);
      });
    })()
  );
});

/**
 * -------------------------------------------------------------------
 * 2. Precache build assets
 * -------------------------------------------------------------------
 */
precacheAndRoute(self.__WB_MANIFEST);

/**
 * 3. CDN image cache (image)
 */
registerRoute(
  ({ url }) => url.origin === 'https://images-qa.zotok.ai', // CDN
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
 * 4. Font assets cache
 */
registerRoute(
  ({ url }) => /\.(woff2?|ttf|otf|eot)(\?.*)?$/i.test(url.href),
  new CacheFirst({
    cacheName: RUNTIME_CACHES.FONTS,
    plugins: [
      new ExpirationPlugin({
        maxEntries: 50,
        maxAgeSeconds: 60 * 86400, // 60 days
      }),
    ],
  })
);

/**
 * -------------------------------------------------------------------
 * 5. Constants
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
 * 6. Utility: manual CacheFirst handler for GET APIs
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
 * 7. Customer list GET – true CacheFirst (no network if cached)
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
 * 8. Customer profile GET – true CacheFirst (no network if cached)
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
 * 9. Customer route list GET – true CacheFirst (no network if cached)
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
 * 10. Customer route group members GET – true CacheFirst (no network if cached)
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

  if (isCataloguePost) {
    event.respondWith(
      (async () => {
        const cacheName = RUNTIME_CACHES.CATALOGUE;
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
 * 12. SPA navigation route – fresh index when online, cached when offline
 */
const navigationHandler = async () => {
  // When online, try to fetch a fresh index.html version-busted by APP_VERSION
  try {
    return await fetch(`/index.html?v=${encodeURIComponent(APP_VERSION)}`, {
      cache: 'reload',
    });
  } catch (err) {
    // Offline: fall back to precached index.html
    const cached = await caches.match('/index.html');
    if (cached) return cached;

    return new Response('You are offline.', {
      status: 503,
      headers: { 'Content-Type': 'text/plain' },
    });
  }
};

// Register App-Shell route for all navigation requests
registerRoute(
  new NavigationRoute(navigationHandler, {
    denylist: [
      /\/api\//, // do NOT treat API as navigations
      /\/hub\//, // backend routes
      /\/sockjs-node\//,
      /\/__vite_ping/,
      /\/assets\//, // JS/CSS/fonts/images are handled by other routes or precache
    ],
  })
);
