import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetDocumentsQuery,
  useLazyGetMediaFromRedingtonQuery,
} from '@zonofi/seller-rtk-store';
import { isDocumentRequest, isRedingtonMedia, isS3Media } from '../functions';
import { GenerateLinkParams, PresignedUrlPayload } from '@zonofi/common';
import { useGetPresignedUrl } from './get-presigned-url';
import { useCallback } from 'react';

type FileAction = 'open' | 'download';

function extractMessageIdFromS3Url(
  url: string
): { channelId: string; messageId: string } | undefined {
  const parts = url.split('/');
  const channelsIndex = parts.indexOf('channels');

  // channels is at index, messageId is at index + 2
  if (channelsIndex !== -1 && parts.length > channelsIndex + 2) {
    return {
      channelId: parts[channelsIndex + 1],
      messageId: parts[channelsIndex + 2],
    };
  }

  return undefined;
}

export const useHandleMediaDownload = ({
  onSuccess,
  onError,
  filename,
  link,
}: {
  onSuccess: (url: string, action: FileAction) => void;
  onError: (error?: any) => void;
  filename?: string;
  link?: string;
}) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchDoc, docResponse] = useLazyGetDocumentsQuery();
  const [fetchMedia, mediaResponse] = useLazyGetMediaFromRedingtonQuery();
  const { getPresignedUrl } = useGetPresignedUrl();

  const getMedia = useCallback(
    async (generateLinkParams: GenerateLinkParams, action: FileAction) => {
      try {
        if (isDocumentRequest(generateLinkParams)) {
          const response = await fetchDoc({
            workspaceId,
            ...generateLinkParams,
          }).unwrap();

          const url = response[0]?.url;
          if (url) {
            onSuccess(url, action);
          }
        } else if (isS3Media(generateLinkParams)) {
          const presignedUrlParams: PresignedUrlPayload = {
            method: 'get',
            ...generateLinkParams,
            name: filename || generateLinkParams.name,
          };

          if (link) {
            const foundIds = extractMessageIdFromS3Url(link);
            if (foundIds) {
              presignedUrlParams.channelId = foundIds.channelId;
              presignedUrlParams.messageId = foundIds.messageId;
            }
          }

          const presignedUrl = await getPresignedUrl(presignedUrlParams);
          if (presignedUrl) {
            onSuccess(presignedUrl, action);
          }
        } else if (isRedingtonMedia(generateLinkParams)) {
          const { url } = await fetchMedia({
            workspaceId,
            ...generateLinkParams,
          }).unwrap();

          onSuccess(url, action);
        } else if (link) {
          onSuccess(link, action);
        } else {
          onError(new Error('No valid media source found'));
        }
      } catch (error) {
        onError(error);
      }
    },
    [workspaceId, fetchDoc, fetchMedia, getPresignedUrl, onSuccess, onError]
  );

  const isLoading =
    mediaResponse.isFetching ||
    mediaResponse.isLoading ||
    docResponse.isLoading;

  return { getMedia, isLoading };
};
