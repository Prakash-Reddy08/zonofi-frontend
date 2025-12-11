import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetDocumentsQuery,
  useLazyGetMediaFromRedingtonQuery,
} from '@zonofi/seller-rtk-store';
import { isDocumentRequest, isRedingtonMedia, isS3Media } from '../functions';
import {
  GenerateLinkParams,
  PresignedUrlPayload,
  ImageFileExtensions,
  AudioFileExtensions,
} from '@zonofi/common';
import { useGetPresignedUrl } from './get-presigned-url';
import { useCallback } from 'react';

export type MediaAction = 'open' | 'download' | 'render';

/**
 * Extracts channelId, messageId, and filename from an S3-like URL.
 */
function extractMessageIdFromS3Url(
  url: string
): { channelId: string; messageId: string; filename?: string } | undefined {
  try {
    const { pathname } = new URL(url);
    const parts = pathname
      .split('/')
      .filter(Boolean)
      .map((p) => decodeURIComponent(p));

    const channelsIndex = parts.indexOf('channels');
    if (channelsIndex === -1 || parts.length < channelsIndex + 3) {
      return undefined;
    }

    return {
      channelId: parts[channelsIndex + 1],
      messageId: parts[channelsIndex + 2],
      filename: parts[channelsIndex + 3],
    };
  } catch {
    return undefined;
  }
}

/**
 * Infers MIME type from filename or extension.
 */
function getContentTypeFromFilename(filename: string): string {
  if (!filename.length) return 'application/octet-stream';

  const ext = filename.split('.').pop()?.toLowerCase();
  if (!ext) return 'application/octet-stream';

  // 🖼️ Image Files
  if (ImageFileExtensions.includes(ext)) {
    if (['whatsapp-image', 'sendPaymentRequestQR'].includes(ext)) return ext;
    if (ext === 'svg') return 'image/svg+xml';
    return 'image/' + (ext === 'jpg' ? 'jpeg' : ext);
  }

  // 🔊 Audio Files
  if (AudioFileExtensions.includes(ext)) {
    if (ext === 'mpga' || ext === 'mpeg') return 'audio/mpeg';
    return 'audio/' + ext;
  }

  // 📄 Document or Data Files
  switch (ext) {
    case 'pdf':
      return 'application/pdf';
    case 'csv':
      return 'text/csv';
    default:
      return 'application/octet-stream';
  }
}

function isValidUrl(value: string): boolean {
  if (!value) return false;

  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
}

interface HandleMediaDownloadPayload {
  onSuccess: (url: string, action: MediaAction) => void;
  onError: (error?: any) => void;
  filename?: string;
  link?: string;
}

export const useHandleMediaDownload = ({
  onSuccess,
  onError,
  filename,
  link,
}: HandleMediaDownloadPayload) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchDoc, docResponse] = useLazyGetDocumentsQuery();
  const [fetchMedia, mediaResponse] = useLazyGetMediaFromRedingtonQuery();
  const { getPresignedUrl } = useGetPresignedUrl();

  const getMedia = useCallback(
    async (
      generateLinkParams?: GenerateLinkParams,
      action?: MediaAction,
      skipLink: boolean = false
    ) => {
      try {
        let url: string | undefined;

        // 1️⃣ Case: Document Request
        if (generateLinkParams && isDocumentRequest(generateLinkParams)) {
          const response = await fetchDoc({
            workspaceId,
            ...generateLinkParams,
          }).unwrap();
          url = response?.[0]?.url;
        }

        // 2️⃣ Case: Redington Media
        else if (generateLinkParams && isRedingtonMedia(generateLinkParams)) {
          const response = await fetchMedia({
            workspaceId,
            ...generateLinkParams,
          }).unwrap();
          url = response?.url;
        }

        // 3️⃣ Case: Direct Link (try presigned URL first)
        else if (!skipLink && link && isValidUrl(link)) {
          const foundIds = extractMessageIdFromS3Url(link);
          if (foundIds) {
            const fileNameToUse = filename || foundIds.filename || '';

            const presignedUrlParams: PresignedUrlPayload = {
              method: 'get',
              channelId: foundIds.channelId,
              messageId: foundIds.messageId,
              name: fileNameToUse,
              cntType: getContentTypeFromFilename(fileNameToUse),
            };

            url = await getPresignedUrl(presignedUrlParams);
          } else {
            // ✅ Fallback: if link exists but no S3 pattern, use the link directly
            url = link;
          }
        }

        // 4️⃣ Case: S3 Media
        else if (generateLinkParams && isS3Media(generateLinkParams)) {
          const fileNameToUse = filename || generateLinkParams.name;
          const cntType =
            generateLinkParams?.cntType ||
            getContentTypeFromFilename(fileNameToUse);
          const presignedUrlParams: PresignedUrlPayload = {
            method: 'get',
            ...generateLinkParams,
            name: fileNameToUse,
            cntType,
          };

          url = await getPresignedUrl(presignedUrlParams);
        }

        // 5️⃣ Fallback
        if (!url) {
          console.error('No valid media source found');
          return;
        }

        onSuccess(url, action ?? 'open');
      } catch (error) {
        if (action !== 'render') onError(error);
      }
    },
    [
      workspaceId,
      fetchDoc,
      fetchMedia,
      getPresignedUrl,
      onSuccess,
      onError,
      link,
      filename,
    ]
  );

  const isLoading =
    mediaResponse.isFetching ||
    mediaResponse.isLoading ||
    docResponse.isLoading;

  return { getMedia, isLoading };
};
