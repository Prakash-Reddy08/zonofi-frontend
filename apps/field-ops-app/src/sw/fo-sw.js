import { precacheAndRoute } from 'workbox-precaching';
import { registerRoute } from 'workbox-routing';
import { CacheFirst } from 'workbox-strategies';
import { ExpirationPlugin } from 'workbox-expiration';

// Inject build assets (handled automatically by Workbox)
precacheAndRoute(self.__WB_MANIFEST);

// Cache images efficiently
registerRoute(
  ({ request }) => request.destination === 'image',
  new CacheFirst({
    cacheName: 'image-cache',
    plugins: [new ExpirationPlugin({ maxEntries: 50 })],
  })
);

registerRoute(
  ({ request, url }) => {
    console.log('url.origin , url.pathname : ', url.origin, url.pathname);
    // const shouldCache = url.origin === 'https://api-qa.zono.digital';
    // console.log('shouldCache : ', shouldCache);
    // return shouldCache;
    return true;
  },
  new CacheFirst({
    cacheName: 'api-cache',
    plugins: [
      new ExpirationPlugin({
        maxEntries: 50,
        maxAgeSeconds: 60 * 60 * 24, // optional: cache for 1 hour
      }),
    ],
  })
);

// registerRoute(
//   ({ request, url }) => {
//     console.log('url.origin , url.pathname , request: ', {
//       urlOrigin: url.origin,
//       urlPathname: url.pathname,
//       request,
//     });
//     const shouldCache = url.origin === 'https://api-qa.zono.digital';
//     console.log('shouldCache : ', shouldCache);
//     return shouldCache;
//   },
//   new CacheFirst({
//     cacheName: 'api-cache',
//     plugins: [
//       new ExpirationPlugin({
//         maxEntries: 50,
//         maxAgeSeconds: 60 * 60, // optional: cache for 1 hour
//       }),
//     ],
//   }),
//   'POST'
// );

// Optional: offline fallback
self.addEventListener('fetch', (event) => {
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request).catch(() => caches.match('/offline.html'))
    );
  }
});
