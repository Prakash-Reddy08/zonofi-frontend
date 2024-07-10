import {
  dispatch,
  getUserData,
  mediaApi,
  store,
} from '@zonofi/seller-rtk-store';

export const getPresignedUrl = async (
  channelId: string,
  messageId: string,
  media: {
    name: string;
    cntType: string;
  },
  method: 'get' | 'put'
) => {
  const userId = getUserData(store.getState()).id;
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
