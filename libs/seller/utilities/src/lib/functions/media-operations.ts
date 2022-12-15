import {
  dispatch,
  getUserData,
  Media,
  mediaApi,
  Message,
  store,
  updateMessages,
} from '@zonofi/seller-rtk-store';
import { UploadToS3 } from '@zonofi/shared';
import { InteractionManager } from 'react-native';

export const uploadMedia = async (
  mediaItem: Media,
  messageId: string,
  receiver: boolean
) => {
  let filename = '';
  let contentType = '';
  const user = getUserData(store?.getState());
  filename = `/${mediaItem?.cUrl}`;
  contentType = `${mediaItem?.mime}`;
  const userId = user?.id;

  const file = {
    uri: mediaItem?.path,
    name: mediaItem?.cUrl,
    type: contentType,
  };

  try {
    const getSignedUrlResponse: any = await dispatch(
      mediaApi.endpoints.getSignUrl.initiate({
        fileName: filename,
        type: contentType === 'application/pdf' ? 'image' : 'pdf',
        userId: userId,
        contentType: contentType,
        destination: mediaItem?.dstn ? mediaItem.dstn : 'channels',
        channelId: mediaItem.cId,
        method: receiver ? 'get' : 'put',
        messageId: messageId,
      })
    );

    if (getSignedUrlResponse.data.presignedUrl) {
      const isUploaded = await UploadToS3(
        getSignedUrlResponse.data.presignedUrl,
        file
      );
      return isUploaded;
    }
  } catch (error) {
    console.log(error, 'uploadError');
    return false;
  }
  return null;
};
export const getSignedUrl = async (
  mediaItem: Media,
  channelId: string,
  messageId: string
) => {
  let filename = '';
  let contentType = '';
  const user = getUserData(store?.getState());
  filename = `/${mediaItem?.cUrl}`;
  contentType = `${mediaItem?.mime}`;
  const userId = user?.id;

  const getSignedUrlResponse: any = await dispatch(
    mediaApi.endpoints.getSignUrl.initiate({
      fileName: filename,
      type: contentType === 'application/pdf' ? 'image' : 'pdf',
      userId: userId,
      contentType: contentType,
      destination: mediaItem?.dstn ? mediaItem.dstn : 'channels',
      channelId,
      method: 'get',
      messageId: messageId,
    })
  );
  return getSignedUrlResponse?.data?.presignedUrl;
};
export const publishMediaItems = async (
  messageData: Message,
  receiver = false
) => {
  let canPublish = true;

  if (!receiver && messageData.media) {
    if (messageData?.sType === 'FRWD') {
      // const mediaItems = [];
      // for (const media of messageData.media) {
      //   const mediaItem = getMediaItemById(media._id);
      //   const mediaItemCopy = { ...mediaItem };
      //   mediaItemCopy.content = '';
      //   mediaItems.push(mediaItemCopy);
      // }
      return { messageData: messageData, canPublish: canPublish };
    } else {
      const mediaItems: Media[] = [];
      for (const media of messageData.media) {
        if (media.sSts === 'F' || media.sSts === 'UF') {
          mediaItems.push({
            ...media,
            sSts: 'P',
          });
        }
        const isUploaded = await uploadMedia(media, messageData._id, receiver);
        mediaItems.push({
          ...media,
          sSts: isUploaded ? 'U' : 'UF',
        });
        canPublish = false;
      }
      messageData.media = mediaItems;
      dispatch(
        updateMessages({
          messages: [messageData],
          channelID: messageData.cId,
        })
      );
      return {
        messageData: messageData,
        canPublish: canPublish,
      };
    }
  }
  return { messageData: messageData, canPublish: canPublish };
};
export const getDownloadUrlAndHeaders = async (
  mediaItem: Media,
  channelId: string,
  messageId: string,
  onSuccess: any,
  onError: any
) => {
  console.log('entered download Media', mediaItem);
  InteractionManager.runAfterInteractions(async () => {
    let filename = '';
    let contentType = '';
    filename = `/${mediaItem?.cUrl}`;
    contentType = `${mediaItem?.mime}`;

    try {
      const getSignedUrlResponse: any = await dispatch(
        mediaApi.endpoints.getSignUrlWithHeaders.initiate({
          destination: mediaItem?.dstn ? mediaItem?.dstn : 'channels',
          channelId: channelId,
          fileName: filename,
          method: 'GET',
          contentType,
          messageId: messageId,
        })
      );
      onSuccess({
        uri: getSignedUrlResponse?.data?.uri,
        headers: getSignedUrlResponse?.data?.headers,
      });
    } catch (e) {
      console.log('presigned Url error', e);
      onError();
    }
  });
};
