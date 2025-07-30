import { registerRoute } from 'workbox-routing';
import {
  CacheFirst,
  StaleWhileRevalidate,
  NetworkFirst,
} from 'workbox-strategies';
import { ExpirationPlugin } from 'workbox-expiration';
import { CacheableResponsePlugin } from 'workbox-cacheable-response';
import { precacheAndRoute, cleanupOutdatedCaches } from 'workbox-precaching';

// This is the ONLY place where self.__WB_MANIFEST should appear
cleanupOutdatedCaches();
precacheAndRoute(self.__WB_MANIFEST);

const log = (message, data = null) => {
  console.log(`[SW] ${message}`, data || '');
};

// Service Worker installation and activation logs
self.addEventListener('install', (event) => {
  log('Service Worker installing...');
  self.skipWaiting();
});

self.skipWaiting();
self.addEventListener('activate', (event) => {
  console.log('[SW] Activated');
  event.waitUntil(self.clients.claim());
});

log('Service Worker script loaded successfully');

// Cache invoice API responses with CacheFirst strategy
registerRoute(
  ({ url, request }) => {
    const matches =
      url.pathname.includes('/invoiceservice/invoices/') &&
      request.method === 'GET';
    if (matches) {
      log(`Invoice route matched: ${url.pathname}`);
    }
    return matches;
  },
  new CacheFirst({
    cacheName: 'invoice-api-cache',
    plugins: [
      new CacheableResponsePlugin({
        statuses: [0, 200],
      }),
      new ExpirationPlugin({
        maxEntries: 100,
        maxAgeSeconds: 24 * 60 * 60, // 24 hours
        purgeOnQuotaError: true,
      }),
      // Custom plugin to log cache hits/misses
      {
        cacheKeyWillBeUsed: async ({ request }) => {
          log(`Cache key for invoice request: ${request.url}`);
          return request;
        },
        cacheWillUpdate: async ({ response }) => {
          log(`Caching invoice response with status: ${response.status}`);
          return response;
        },
        cachedResponseWillBeUsed: async ({ cachedResponse, request }) => {
          if (cachedResponse) {
            log(`Cache HIT for invoice: ${request.url}`);
          } else {
            log(`Cache MISS for invoice: ${request.url}`);
          }
          return cachedResponse;
        },
      },
    ],
  })
);

log('Invoice route registered with CacheFirst strategy');

// Cache /hub/ API endpoints with StaleWhileRevalidate
registerRoute(
  ({ url, request }) => {
    const matches =
      url.pathname.includes('/hub/') &&
      !url.pathname.includes('/invoiceservice/invoice/') &&
      request.method === 'GET';
    if (matches) {
      log(`Hub API route matched: ${url.pathname}`);
    }
    return matches;
  },
  new StaleWhileRevalidate({
    cacheName: 'hub-api-cache',
    plugins: [
      new CacheableResponsePlugin({
        statuses: [0, 200],
      }),
      new ExpirationPlugin({
        maxEntries: 50,
        maxAgeSeconds: 60 * 60, // 1 hour
        purgeOnQuotaError: true,
      }),
    ],
  })
);

log('Hub API route registered with StaleWhileRevalidate strategy');

// Cache other general API endpoints
registerRoute(
  ({ url, request }) => {
    const matches =
      (url.pathname.includes('/api/') || url.pathname.includes('service/')) &&
      !url.pathname.includes('/invoiceservice/invoice/') &&
      !url.pathname.includes('/hub/') &&
      request.method === 'GET';
    if (matches) {
      log(`General API route matched: ${url.pathname}`);
    }
    return matches;
  },
  new StaleWhileRevalidate({
    cacheName: 'general-api-cache',
    plugins: [
      new CacheableResponsePlugin({
        statuses: [0, 200],
      }),
      new ExpirationPlugin({
        maxEntries: 50,
        maxAgeSeconds: 30 * 60, // 30 minutes
        purgeOnQuotaError: true,
      }),
    ],
  })
);

log('General API route registered with StaleWhileRevalidate strategy');

// Handle POST/PUT/DELETE requests - these should invalidate related cache
self.addEventListener('fetch', (event) => {
  if (
    event.request.method === 'POST' ||
    event.request.method === 'PUT' ||
    event.request.method === 'DELETE'
  ) {
    log(
      `Intercepting ${event.request.method} request to: ${event.request.url}`
    );

    event.respondWith(
      fetch(event.request)
        .then(async (response) => {
          // If the request was successful, clear related cache
          if (response.ok) {
            const url = new URL(event.request.url);
            log(
              `${event.request.method} request successful, clearing related cache`
            );

            // Clear invoice cache if invoice was modified
            if (url.pathname.includes('/invoiceservice/')) {
              const cache = await caches.open('invoice-api-cache');
              const keys = await cache.keys();
              const invoiceKeys = keys.filter((key) =>
                key.url.includes('/invoiceservice/invoice/')
              );
              await Promise.all(invoiceKeys.map((key) => cache.delete(key)));
              log(`Cleared ${invoiceKeys.length} invoice cache entries`);
            }

            // Clear hub API cache for related endpoints
            if (url.pathname.includes('/hub/')) {
              const cache = await caches.open('hub-api-cache');
              await cache.delete(event.request.url);
              log(`Cleared Hub API cache for: ${event.request.url}`);
            }

            // Clear general API cache
            if (
              url.pathname.includes('/api/') ||
              url.pathname.includes('service/')
            ) {
              const cache = await caches.open('general-api-cache');
              await cache.delete(event.request.url);
              log(`Cleared General API cache for: ${event.request.url}`);
            }
          } else {
            log(
              `${event.request.method} request failed with status: ${response.status}`
            );
          }

          return response;
        })
        .catch((error) => {
          log(`${event.request.method} request error:`, error);
          throw error;
        })
    );
  }
});

// Handle update prompts (for prompt for update behavior)
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

log('Service Worker setup complete - all routes and handlers registered');
