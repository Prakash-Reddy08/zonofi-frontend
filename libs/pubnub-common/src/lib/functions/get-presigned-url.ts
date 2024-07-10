import { Media } from '@zonofi/common';
import { dispatch, mediaApi } from '@zonofi/seller-rtk-store';

export const getPresignedUrl = async (
  messageId: string,
  channelId: string,
  userId: string,
  media: Media,
  method: 'get' | 'put'
) => {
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
