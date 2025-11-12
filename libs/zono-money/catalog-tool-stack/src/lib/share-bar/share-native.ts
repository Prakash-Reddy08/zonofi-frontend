export type ShareFailureReason =
  | 'unsupported'
  | 'files-not-supported'
  | 'no-images'
  | 'aborted'
  | 'unknown';

export interface ShareResult {
  success: boolean;
  reason?: ShareFailureReason;
  error?: unknown;
}

export interface ShareFileOptions {
  file: File;
  title?: string;
  text?: string;
}

export interface ShareImageUrlsOptions {
  imageUrls: string[];
  title?: string;
  text?: string;
  fileName?: string;
}

const ensureNavigator = () => {
  if (typeof navigator === 'undefined') {
    return null;
  }
  return navigator;
};

export const shareFileNative = async ({
  file,
  title,
  text,
}: ShareFileOptions): Promise<ShareResult> => {
  const nav = ensureNavigator();
  if (!nav || typeof nav.share !== 'function') {
    return { success: false, reason: 'unsupported' };
  }

  if (typeof nav.canShare === 'function' && !nav.canShare({ files: [file] })) {
    return { success: false, reason: 'files-not-supported' };
  }

  const shareData: ShareData = {
    title,
    text,
    files: [file],
  };

  try {
    await nav.share(shareData);
    return { success: true };
  } catch (error: any) {
    if (error?.name === 'AbortError') {
      return { success: false, reason: 'aborted', error };
    }
    if (
      error?.name === 'NotAllowedError' ||
      error?.name === 'NotSupportedError' ||
      error?.name === 'TypeError'
    ) {
      return { success: false, reason: 'files-not-supported', error };
    }
    return { success: false, reason: 'unknown', error };
  }
};

export const fetchImageAsFile = async (
  url: string,
  filename: string
): Promise<File> => {
  const response = await fetch(url, { mode: 'cors' });
  if (!response.ok) {
    throw new Error(
      `Failed to fetch image for sharing. Status: ${response.status}`
    );
  }

  const blob = await response.blob();
  const type = blob.type || 'image/jpeg';
  return new File([blob], filename, { type });
};

export const shareImageUrlsNative = async ({
  imageUrls,
  title,
  text,
  fileName,
}: ShareImageUrlsOptions): Promise<ShareResult> => {
  if (!imageUrls.length) {
    return { success: false, reason: 'no-images' };
  }

  const primaryUrl = imageUrls[0];
  const resolvedFileName =
    fileName || `zotok-image-${Date.now().toString(36)}.jpg`;

  try {
    const file = await fetchImageAsFile(primaryUrl, resolvedFileName);
    return await shareFileNative({ file, title, text });
  } catch (error) {
    return { success: false, reason: 'unknown', error };
  }
};
