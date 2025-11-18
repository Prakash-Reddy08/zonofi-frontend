import { useEffect, useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import moment from 'moment';
import _ from 'lodash';

export interface S3Folder {
  name: string;
  path: string;
  totalCount: number;
  createdAt: string;
}

export type ImageItem = {
  src: string;
  name: string;
  sku: string;
  price: number;
  linkUrl: string;
};

export interface S3File {
  name: string;
  path: string;
  key: string;
  size: number;
  lastModified: string | null;
}

export function toImagesFormat(
  files: S3File[],
  opts?: {
    defaultName?: string; // fallback name for all
    defaultSku?: string; // fallback SKU for all
    defaultPrice?: number; // fallback price for all
    defaultLinkUrl?: string; // fallback link for all
  }
): ImageItem[] {
  const isImage = (n: string) =>
    /\.(jpe?g|png|webp|gif|bmp|tiff|svg)$/i.test(n);

  const toTitle = (base: string) =>
    base
      .replace(/\.[^/.]+$/g, '') // strip extension
      .replace(/[_-]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .replace(/\b\w/g, (c) => c.toUpperCase());

  return files
    .filter((f) => f.name && !f.name.startsWith('.') && isImage(f.name))
    .map((f, i) => {
      const autoName = toTitle(f.name);
      return {
        src: f.path, // <-- from Lambda
        name: opts?.defaultName ?? autoName, // hard-code or filename
        sku: opts?.defaultSku ?? `SKU${String(i + 1).padStart(9, '0')}`,
        price: opts?.defaultPrice ?? 600,
        linkUrl: opts?.defaultLinkUrl ?? f.path, // or any product page
      };
    });
}

export function toImagesObject(
  folderName: string,
  files: S3File[],
  opts?: Parameters<typeof toImagesFormat>[1]
) {
  return { [folderName]: toImagesFormat(files, opts) };
}

const BASE_URL = `https://umk7dugplzeyuarkdzeefifvja0gwblu.lambda-url.ap-south-1.on.aws`;
const BLOB_BASE_URL = `https://veidemdwrtcvrrmqx3a32jwi440glfso.lambda-url.ap-south-1.on.aws`;

async function listGallery(workspaceId: string) {
  const res = await fetch(`${BASE_URL}/gallery/${workspaceId}`);
  if (!res.ok) throw new Error(`Failed to fetch gallery: ${res.statusText}`);
  return res.json() as Promise<{
    workspaceId: string;
    basePrefix: string;
    folders: S3Folder[];
    files: S3File[];
  }>;
}

async function getSignedImageUrl(workspaceId: string, objectPath: string) {
  const res = await fetch(
    `${BASE_URL}/gallery/${workspaceId}/${encodeURIComponent(objectPath)}`
  );
  if (!res.ok) throw new Error(`Failed to get image URL: ${res.statusText}`);
  const data = await res.json();
  return data.url as string;
}

async function listFolderFiles(workspaceId: string, folderPath: string) {
  const res = await fetch(
    `${BASE_URL}/gallery/${workspaceId}/${encodeURIComponent(folderPath)}`
  );
  if (!res.ok)
    throw new Error(`Failed to fetch folder files: ${res.statusText}`);
  const data = await res.json();
  return data.files as S3File[];
}

export async function getImageBlobFromLambda(s3Url: string): Promise<Blob> {
  // We send the S3 key, not the full URL
  const url = `${BLOB_BASE_URL}/blob/${encodeURIComponent(s3Url)}`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(
      `Failed to fetch image blob: ${res.status} ${res.statusText}`
    );
  }

  const contentType = res.headers.get('Content-Type') || 'image/png';
  const arrayBuffer = await res.arrayBuffer();
  return new Blob([arrayBuffer], { type: contentType });
}

// ✅ Hook: fetches folders + files from Lambda
export const useFolderList = () => {
  const [folders, setFolders] = useState<S3Folder[]>([]);
  const [files, setFiles] = useState<S3File[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const params = useParams();
  const [searchParams] = useSearchParams(); // <-- add support for query string

  // Example: convert query params to an object
  const query = Object.fromEntries(searchParams.entries());
  const workspaceId = query.id;
  console.log('workspaceId', workspaceId, 'queryParams', query);
  useEffect(() => {
    console.log('workspaceId', workspaceId, 'queryParams', query);
    if (!workspaceId) return;

    if (_.isEmpty(folders)) {
      setLoading(true);
      listGallery(workspaceId)
        .then((data) => {
          setFolders(data.folders);
          setFiles(data.files);
          setError(null);
        })
        .catch((err) => {
          setError(err.message || 'Failed to load gallery');
        })
        .finally(() => setLoading(false));
    }
  }, [workspaceId]);

  const foldersData = useMemo(() => {
    return folders.map((folder) => ({
      id: folder.name,
      name: folder.name,
      date: moment.utc(folder.createdAt).local().format('DD/MM/YYYY'),
      items: folder.totalCount,
    }));
  }, [folders]);

  useEffect(() => {
    if (params?.folderId) {
      const folder = folders.find((f) => f.name === params?.folderId);
      console.log('folder', folders, params?.folderId, folder);
      if (!folder) return;
      setLoading(true);
      listFolderFiles(workspaceId, folder.path)
        .then(setFiles)
        .catch((err) => setError(err.message))
        .finally(() => setLoading(false));
    }
  }, [workspaceId, params?.folderId, folders]);

  const images = toImagesObject(params?.folderId ?? '', files, {
    defaultSku: 'SKU771288219',
    defaultPrice: 600,
    defaultLinkUrl:
      'https://www.pexels.com/photo/cool-man-in-t-shirt-posing-in-studio-20605798/',
  });

  return {
    folders: foldersData,
    images,
    files,
    loading,
    error,
    getSignedImageUrl,
    query,
  };
};
