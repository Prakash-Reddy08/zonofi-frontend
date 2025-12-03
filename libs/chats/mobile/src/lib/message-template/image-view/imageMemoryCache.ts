const MAX_ITEMS = 30; // safe for full-res photos in RN

// messageId -> signed media url
const cache = new Map<string, string>();

export const getCachedImageUri = (key: string) => {
  if (!cache.has(key)) return null;

  const val = cache.get(key)!;

  // LRU refresh
  cache.delete(key);
  cache.set(key, val);

  return val;
};

export const addCachedImageUri = (key: string, uri: string) => {
  if (cache.has(key)) cache.delete(key);
  cache.set(key, uri);

  // LRU eviction
  if (cache.size > MAX_ITEMS) {
    const lruKey = cache.keys().next().value;
    if (lruKey) cache.delete(lruKey);
  }
};
