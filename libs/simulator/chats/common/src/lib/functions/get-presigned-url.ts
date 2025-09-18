import { Media } from '@zonofi/simulator-common';
import { dispatch, getUserId, mediaApi, store } from '@zonofi/simulator-store';

export const getPresignedUrl = async (
  channelId: string,
  messageId: string,
  media:
    | Media
    | {
        name: string;
        cntType: string;
      },
  method: 'get' | 'put'
) => {
  const userId = getUserId(store.getState());
  const signedUrl: any = await dispatch(
    mediaApi.endpoints.getSignUrl.initiate({
      fileName: `/${media.name}`,
      type: media.cntType,
      contentType: media.cntType,
      destination: 'channels',
      method,
      channelId,
      messageId,
      userId,
    })
  );

  const { presignedUrl } = signedUrl?.data || {};
  return presignedUrl as string;
};
