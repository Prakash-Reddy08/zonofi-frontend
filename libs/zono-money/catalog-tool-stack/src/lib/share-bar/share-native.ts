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

export interface SharePayload {
  blob: Blob;
  file: File;
  dataUrl: string;
}

const ensureNavigator = () => {
  if (typeof navigator === 'undefined') {
    return null;
  }
  return navigator;
};

const fetchImageBlob = async (url: string): Promise<Blob> => {
  const response = await fetch(url, { mode: 'cors' });
  if (!response.ok) {
    throw new Error(
      `Failed to fetch image for sharing. Status: ${response.status}`
    );
  }

  return await response.blob();
};

export const fetchImageAsFile = async (
  url: string,
  filename: string
): Promise<File> => {
  const blob = await fetchImageBlob(url);
  const type = blob.type || 'image/jpeg';
  return new File([blob], filename, { type });
};

const blobToDataUrl = (blob: Blob): Promise<string> =>
  new Promise((resolve, reject) => {
    if (typeof FileReader === 'undefined') {
      reject(new Error('FileReader API is not available in this environment.'));
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });

const getExtensionFromMimeType = (type: string) => {
  if (!type) return 'jpg';
  const parts = type.split('/');
  if (parts.length < 2) {
    return 'jpg';
  }
  const subtype = parts[1];
  if (!subtype) return 'jpg';
  if (subtype === 'jpeg') return 'jpg';
  const plusIndex = subtype.indexOf('+');
  if (plusIndex !== -1) {
    return subtype.slice(0, plusIndex);
  }
  return subtype;
};

const ensureFileNameWithExtension = (
  fileName: string | undefined,
  extension: string
) => {
  if (!fileName || fileName.trim().length === 0) {
    return `zotok-image-${Date.now().toString(36)}.${extension}`;
  }

  if (fileName.includes('.')) {
    return fileName;
  }

  return `${fileName}.${extension}`;
};

export const createSharePayloadFromUrl = async (
  url: string,
  fileName?: string
): Promise<SharePayload> => {
  const blob = await fetchImageBlob(url);
  const type = blob.type || 'image/jpeg';
  const extension = getExtensionFromMimeType(type);
  const resolvedFileName = ensureFileNameWithExtension(fileName, extension);
  const file = new File([blob], resolvedFileName, { type });
  const dataUrl = await blobToDataUrl(blob);

  return { blob, file, dataUrl };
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

  if (typeof nav.canShare === 'function') {
    try {
      if (!nav.canShare({ files: [file] })) {
        console.warn(
          'navigator.canShare reported files not supported. Attempting to share anyway.'
        );
      }
    } catch (error: any) {
      // Browsers might throw if canShare receives unsupported data,
      // fall back to attempting share directly.
      console.warn(
        'navigator.canShare threw an error, attempting share directly.',
        error
      );
    }
  }

  const shareAttempts: ShareData[] = [
    {
      title,
      text,
      files: [file],
    },
  ];

  // Some browsers (notably iOS Safari) reject shares that include both
  // files and text. Fallback to a file-only payload if the first attempt fails.
  if (text) {
    shareAttempts.push({
      title,
      files: [file],
    });
  }

  for (const shareData of shareAttempts) {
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
        // Continue loop to try a simpler payload, or report after loop if all attempts fail.
        if (shareData === shareAttempts[shareAttempts.length - 1]) {
          return { success: false, reason: 'files-not-supported', error };
        }
        continue;
      }
      return { success: false, reason: 'unknown', error };
    }
  }

  return { success: false, reason: 'unknown' };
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
    const payload = await createSharePayloadFromUrl(
      primaryUrl,
      resolvedFileName
    );
    return await shareFileNative({ file: payload.file, title, text });
  } catch (error) {
    return { success: false, reason: 'unknown', error };
  }
};
