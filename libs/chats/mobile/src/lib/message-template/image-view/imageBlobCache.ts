import RNBlobUtil from 'react-native-blob-util';

const { fs } = RNBlobUtil;

const MAX_CACHE_BYTES = 20 * 1024 * 1024;

const CACHE_DIR = `${fs.dirs.CacheDir}/imageBlobCache`;
const META_FILE = `${CACHE_DIR}/meta.json`;

// Hot in-memory map (short-lived)
const activeFiles = new Map<string, string>();

type MetaEntry = {
  size: number;
  lastUsed: number;
};

type MetaMap = Record<string, MetaEntry>;

/* ---------------- Init ---------------- */

const ensureCacheDir = async () => {
  if (!(await fs.exists(CACHE_DIR))) {
    await fs.mkdir(CACHE_DIR);
  }
};

const loadMeta = async (): Promise<MetaMap> => {
  try {
    if (!(await fs.exists(META_FILE))) return {};
    return JSON.parse(await fs.readFile(META_FILE, 'utf8'));
  } catch {
    return {};
  }
};

const saveMeta = async (meta: MetaMap) => {
  await fs.writeFile(META_FILE, JSON.stringify(meta), 'utf8');
};

/* ---------------- GET ---------------- */

const getFromCache = async (key: string): Promise<string | null> => {
  const mem = activeFiles.get(key);
  if (mem) return mem;

  await ensureCacheDir();
  const meta = await loadMeta();
  const entry = meta[key];

  if (!entry) return null;

  const path = `${CACHE_DIR}/${key}`;

  if (!(await fs.exists(path))) {
    delete meta[key];
    await saveMeta(meta);
    return null;
  }

  meta[key].lastUsed = Date.now();
  await saveMeta(meta);

  activeFiles.set(key, path);
  return `file://${path}`;
};

/* ---------------- SET ---------------- */

const addToCache = async (key: string, filePath: string) => {
  await ensureCacheDir();
  const meta = await loadMeta();

  const stat = await fs.stat(filePath);

  meta[key] = {
    size: Number(stat.size),
    lastUsed: Date.now(),
  };

  await saveMeta(meta);
  await enforceLRULimit(meta);
};

/* ---------------- LRU EVICTION ---------------- */

const enforceLRULimit = async (meta: MetaMap) => {
  const entries = Object.entries(meta).map(([key, value]) => ({
    key,
    ...value,
  }));

  let totalBytes = entries.reduce((s, e) => s + e.size, 0);

  entries.sort((a, b) => a.lastUsed - b.lastUsed);

  for (const entry of entries) {
    if (totalBytes <= MAX_CACHE_BYTES) break;

    const path = `${CACHE_DIR}/${entry.key}`;

    if (await fs.exists(path)) {
      await fs.unlink(path);
    }

    activeFiles.delete(entry.key);
    delete meta[entry.key];
    totalBytes -= entry.size;
  }

  await saveMeta(meta);
};

/* ---------------- PUBLIC API ---------------- */

export const loadImageBlob = async (
  cacheKey: string,
  presignedUrl: string
): Promise<string> => {
  try {
    const cached = await getFromCache(cacheKey);
    if (cached) return cached;

    await ensureCacheDir();

    const targetPath = `${CACHE_DIR}/${cacheKey}`;

    const res = await RNBlobUtil.config({
      fileCache: true,
      path: targetPath,
    }).fetch('GET', presignedUrl);

    if (res.info().status !== 200) {
      console.error('Image fetch failed', res.info().status);
      return '';
    }

    await addToCache(cacheKey, targetPath);

    activeFiles.set(cacheKey, targetPath);
    return `file://${targetPath}`;
  } catch (err) {
    console.error('loadImageBlob error:', err);
    return '';
  }
};

/* ---------------- Sync getter ---------------- */

export const getCachedImageBlob = (key: string): string | null => {
  const path = activeFiles.get(key);
  return path ? `file://${path}` : null;
};

/* ---------------- CLEAR ---------------- */

export const clearImageCache = async () => {
  activeFiles.clear();
  if (await fs.exists(CACHE_DIR)) {
    await fs.unlink(CACHE_DIR);
  }
};
