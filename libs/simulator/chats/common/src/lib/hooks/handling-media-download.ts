import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetDocumentsQuery,
  useLazyGetMediaFromRedingtonQuery,
} from '@zonofi/simulator-store';
import { isDocumentRequest, isRedingtonMedia } from '../functions';
import { GenerateLinkParams } from '@zonofi/simulator-common';

type FileAction = 'open' | 'download';

export const useHandleMediaDownload = ({
  onSuccess,
  onError,
}: {
  onSuccess: (url: string, action: FileAction) => void;
  onError: (error?: any) => void;
}) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchDoc, docResponse] = useLazyGetDocumentsQuery();
  const [fetchMedia, mediaResponse] = useLazyGetMediaFromRedingtonQuery();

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
    // else if (isRedingtonMedia(generateLinkParams)) {
    //   await fetchMedia({ workspaceId, ...generateLinkParams })
    //     .unwrap()
    //     .then(({ url }) => onSuccess(url, action))
    //     .catch((error) => onError(error));
    // }
    // else if (link) {
    //   onSuccess(link, action);
    // }
  };

  return {
    getMedia,
    isLoading:
      mediaResponse.isFetching ||
      mediaResponse.isLoading ||
      docResponse.isLoading,
  };
};
