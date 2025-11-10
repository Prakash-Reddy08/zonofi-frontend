import { useEffect, useState } from 'react';
import { useAppSelector, getWorkspaceId } from '@zonofi/zono-money-store';

export interface S3Folder {
  name: string;
  path: string;
}

export interface S3File {
  name: string;
  path: string;
  key: string;
  size: number;
  lastModified: string | null;
}
const BASE_URL = `https://zono-digital-images-qa-catalogue-gallery.lambda-url.ap-south-1.on.aws`;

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

// ✅ Hook: fetches folders + files from Lambda
export const useGalleryData = () => {
  const [folders, setFolders] = useState<S3Folder[]>([]);
  const [files, setFiles] = useState<S3File[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const workspaceId = 'aba9c750-ea37-4a1f-8d25-014b2209b505';
  useEffect(() => {
    if (!workspaceId) return;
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
  }, [workspaceId]);

  return { galleryFolders: folders, files, loading, error, getSignedImageUrl };
};
