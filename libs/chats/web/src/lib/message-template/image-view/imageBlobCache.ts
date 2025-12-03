const isMobile = /Mobi|Android/i.test(navigator.userAgent);

// Memory limits
const MAX_CACHE_BYTES = isMobile
  ? 25 * 1024 * 1024 // 25 MB
  : 80 * 1024 * 1024; // 80 MB

// key -> { url, size }
const cache = new Map<string, { url: string; size: number }>();

let totalBytes = 0;

// -------------------------
// LRU GET
// -------------------------
const getFromCache = (key: string): string | null => {
  const item = cache.get(key);
  if (!item) return null;

  // Refresh LRU order
  cache.delete(key);
  cache.set(key, item);

  return item.url;
};

// -------------------------
// LRU SET
// -------------------------
const addToCache = (key: string, blobUrl: string, size: number) => {
  if (cache.has(key)) {
    const old = cache.get(key)!;
    totalBytes -= old.size;
    URL.revokeObjectURL(old.url);
    cache.delete(key);
  }

  cache.set(key, { url: blobUrl, size });
  totalBytes += size;

  // Evict until memory <= limit
  while (totalBytes > MAX_CACHE_BYTES && cache.size > 0) {
    const lruKey = cache.keys().next().value;
    if (lruKey) {
      const lruItem = cache.get(lruKey)!;

      URL.revokeObjectURL(lruItem.url);

      totalBytes -= lruItem.size;
      cache.delete(lruKey);
    }
  }
};

// -------------------------
// CLEANUP
// -------------------------
export const clearImageCache = () => {
  cache.forEach(({ url }) => URL.revokeObjectURL(url));
  cache.clear();
  totalBytes = 0;
};

window.addEventListener('beforeunload', clearImageCache);

// -------------------------
// PUBLIC FETCHER
// -------------------------
export const loadImageBlob = async (
  cacheKey: string,
  presignedUrl: string
): Promise<string> => {
  try {
    // ✅ Cache hit
    const cached = getFromCache(cacheKey);
    if (cached) return cached;

    // ❌ Cache miss
    const res = await fetch(presignedUrl);

    if (!res.ok) {
      console.error('Image fetch failed:', res.status, res.statusText);
      return '';
    }

    const blob = await res.blob();
    const blobUrl = URL.createObjectURL(blob);

    addToCache(cacheKey, blobUrl, blob.size);

    return blobUrl;
  } catch (err) {
    console.error('loadImageBlob error:', err);
    return '';
  }
};

export const getCachedImageBlob = (key: string): string | null => {
  const cached = getFromCache(key);
  return cached;
};

// --------------------------------------------------
// DEVTOOLS DEBUG (safe for prod, zero overhead when unused)
// --------------------------------------------------

if (typeof window !== 'undefined') {
  // @ts-ignore
  window.__imageBlobCache = {
    // expose readonly handles
    get size() {
      return cache.size;
    },

    get totalMb() {
      return (totalBytes / 1024 / 1024).toFixed(2);
    },

    keys() {
      return [...cache.keys()];
    },

    values() {
      return [...cache.values()];
    },

    entries() {
      return [...cache.entries()];
    },

    map() {
      return cache;
    },

    clear() {
      clearImageCache();
      console.info('[imageBlobCache] Cleared cache via DevTools');
    },
  };

  console.info(
    '[imageBlobCache] DevTools debug enabled. Access via `window.__imageBlobCache`'
  );
}
