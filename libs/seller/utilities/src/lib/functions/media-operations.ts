import {
  dispatch,
  getChannelById,
  getMediaItemById,
  getUserData,
  Media,
  mediaApi,
  Message,
  MessageContentType,
  store,
  updateMessages,
} from '@zonofi/seller-rtk-store';
import { UploadToS3 } from '@zonofi/shared';
import { InteractionManager } from 'react-native';

export const uploadMedia = async (
  mediaItem: Media,
  channelId: string,
  messageId: string,
  receiverSide: boolean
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
        channelId,
        method: receiverSide ? 'get' : 'put',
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
  receiverSide = false
) => {
  let canPublish = true;
  if (!receiverSide) {
    if (
      (messageData.type === MessageContentType.IMAGE ||
        messageData.type === MessageContentType.DOCUMENT) &&
      messageData.media
    ) {
      const channel = getChannelById(messageData.cId);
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
          if (media) {
            if (media.sSts === 'F' || media.sSts === 'UF') {
              mediaItems.push({
                ...media,
                sSts: 'P',
              });
            }
            const isUploaded = await uploadMedia(
              media,
              channel?.parentChannelId
                ? channel?.parentChannelId
                : messageData.cId,
              messageData._id,
              receiverSide
            );
            if (isUploaded) {
              mediaItems.push({
                ...media,
                sSts: 'U',
              });
            } else {
              canPublish = false;
              mediaItems.push({
                ...media,
                sSts: 'UF',
              });
              mediaItems.push(media);
            }
          }
        }
        messageData.media = mediaItems;
        dispatch(
          updateMessages({
            messages: [messageData],
            channelID: messageData.cId,
          })
        );
        return { messageData: messageData, canPublish: canPublish };
      }
    }
    return { messageData: messageData, canPublish: canPublish };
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
