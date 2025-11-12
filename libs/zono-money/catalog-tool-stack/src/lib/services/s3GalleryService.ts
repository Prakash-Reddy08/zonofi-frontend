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

export async function listGallery(workspaceId: string) {
  const res = await fetch(`${BASE_URL}/gallery/${workspaceId}`);
  if (!res.ok) throw new Error(`Failed to fetch gallery: ${res.statusText}`);
  return res.json() as Promise<{
    workspaceId: string;
    basePrefix: string;
    folders: S3Folder[];
    files: S3File[];
  }>;
}

export async function getSignedImageUrl(
  workspaceId: string,
  objectPath: string
) {
  const res = await fetch(
    `${BASE_URL}/gallery/${workspaceId}/${encodeURIComponent(objectPath)}`
  );
  if (!res.ok) throw new Error(`Failed to get image URL: ${res.statusText}`);
  const data = await res.json();
  return data.url as string;
}
