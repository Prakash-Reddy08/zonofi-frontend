/* eslint-env serviceworker, browser */
/* eslint-disable no-restricted-globals */

import { precacheAndRoute } from 'workbox-precaching';
import { registerRoute, setDefaultHandler } from 'workbox-routing';
import {
  NetworkFirst,
  CacheFirst,
  StaleWhileRevalidate,
} from 'workbox-strategies';
import { BackgroundSyncPlugin } from 'workbox-background-sync';

self.__WB_DISABLE_DEV_LOGS = true;

console.log('[service-worker.js] : running');

// Precache build assets (auto-injected by workbox-build)
precacheAndRoute([] || []);

// ---------- Caching Rules ----------

// Static images
registerRoute(
  ({ request }) => request.destination === 'image',
  new CacheFirst({
    cacheName: 'images-cache',
    matchOptions: { ignoreVary: true },
  })
);

// API caching with background sync
const bgSyncPlugin = new BackgroundSyncPlugin('apiQueue', {
  maxRetentionTime: 60 * 24, // 24h retry window
});

registerRoute(
  ({ url, request }) => {
    console.log('[service-worker.js] : received url : ', url, request);
    return url.pathname.startsWith('hub/commerce-v2orders/orders/');
  },
  new NetworkFirst({
    cacheName: 'api-cache',
    networkTimeoutSeconds: 5,
    plugins: [bgSyncPlugin],
  }),
  'GET'
);

// Fallback handler
setDefaultHandler(new StaleWhileRevalidate());

// ---------- Online Refresh ----------

self.addEventListener('sync', (event) => {
  if (event.tag === 'apiQueue' || event.tag.startsWith('refresh-api-data'))
    console.log('[service-worker.js] : sync event triggered');
  event.waitUntil(refreshCriticalApis());
});

self.addEventListener('message', async (event) => {
  if (event.data?.type === 'REFRESH_APIS') {
    await refreshCriticalApis();
    const allClients = await self.clients.matchAll();
    for (const c of allClients) c.postMessage({ type: 'REFRESH_DONE' });
  }
});

async function refreshCriticalApis() {
  const cache = await caches.open('api-cache');

  const critical = [
    'https://api-qa.zono.digital/hub/bot/api/v1/agent-settings/aba9c750-ea37-4a1f-8d25-014b2209b505?sellerWorkspaceId=aba9c750-ea37-4a1f-8d25-014b2209b505&includeTasks=true',
  ];

  // Replace these with your real tokens at runtime (or load from IndexedDB/postMessage)
  const accessToken =
    'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiMTU4OWNlZGEtODFiOS00ZTNhLThhN2MtNGViOTY4ZDdlNTNmIiwid29ya3NwYWNlSWQiOiJhYmE5Yzc1MC1lYTM3LTRhMWYtOGQyNS0wMTRiMjIwOWI1MDUiLCJ3b3Jrc3BhY2VSb2xlcyI6WyJhZG0iXX0sImlhdCI6MTc2MjE0OTk0NCwiZXhwIjoxNzYyMTUxMTQ0fQ.chxoh9G0tgXvC48QnkGZdfPQ4Bo6YCwiJmvl-rRNJJ0';
  const refreshToken =
    'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiMTU4OWNlZGEtODFiOS00ZTNhLThhN2MtNGViOTY4ZDdlNTNmIiwid29ya3NwYWNlSWQiOiJhYmE5Yzc1MC1lYTM3LTRhMWYtOGQyNS0wMTRiMjIwOWI1MDUiLCJ3b3Jrc3BhY2VSb2xlcyI6WyJhZG0iXX0sImlhdCI6MTc2MTkwNDI1MCwiZXhwIjoxNzY0MzIzNDUwfQ.DtriZQey6l5AIeSmSaJ5Vs4dPidXdwSYc6QKXBLLhW4';

  for (const url of critical) {
    try {
      console.log('[service-worker.js] : refreshing url :', url);

      const res = await fetch(url, {
        method: 'GET',
        cache: 'no-store',
        headers: {
          authorization: accessToken,
        },
      });

      if (res.ok) {
        await cache.put(url, res.clone());
        console.log('[service-worker.js] : cached response successfully');
      } else {
        console.warn('[service-worker.js] : failed to refresh', res.status);
      }
    } catch (err) {
      console.error('[service-worker.js] : fetch error', err);
    }
  }
}
