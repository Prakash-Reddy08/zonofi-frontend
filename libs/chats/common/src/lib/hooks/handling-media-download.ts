import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetDocumentsQuery,
  useLazyGetMediaFromRedingtonQuery,
} from '@zonofi/seller-rtk-store';
import { isDocumentRequest, isRedingtonMedia, isS3Media } from '../functions';
import { GenerateLinkParams, PresignedUrlPayload } from '@zonofi/common';
import { useGetPresignedUrl } from './get-presigned-url';

type FileAction = 'open' | 'download';

export const useHandleMediaDownload = ({
  onSuccess,
  onError,
  filename,
}: {
  onSuccess: (url: string, action: FileAction) => void;
  onError: (error?: any) => void;
  filename?: string;
}) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchDoc, docResponse] = useLazyGetDocumentsQuery();
  const [fetchMedia, mediaResponse] = useLazyGetMediaFromRedingtonQuery();
  const { getPresignedUrl } = useGetPresignedUrl();

  const getMedia = async (
    generateLinkParams: GenerateLinkParams,
    action: FileAction,
    link?: string
  ) => {
    if (isDocumentRequest(generateLinkParams))
      await fetchDoc({ workspaceId, ...generateLinkParams })
        .unwrap()
        .then((response) => {
          const url = response[0]?.url;
          if (url) onSuccess(url, action);
        })
        .catch((error) => onError(error));
    else if (isS3Media(generateLinkParams)) {
      const presignedUrlParams: PresignedUrlPayload = {
        method: 'get',
        ...generateLinkParams,
      };
      if (presignedUrlParams.name === undefined && filename) {
        presignedUrlParams.name = filename;
      }
      const presignedUrl = await getPresignedUrl(presignedUrlParams);
      if (presignedUrl) {
        onSuccess(presignedUrl, action);
      }
    } else if (isRedingtonMedia(generateLinkParams)) {
      await fetchMedia({ workspaceId, ...generateLinkParams })
        .unwrap()
        .then(({ url }) => onSuccess(url, action))
        .catch((error) => onError(error));
    } else if (link) {
      onSuccess(link, action);
    }
  };

  return {
    getMedia,
    isLoading:
      mediaResponse.isFetching ||
      mediaResponse.isLoading ||
      docResponse.isLoading,
  };
};
