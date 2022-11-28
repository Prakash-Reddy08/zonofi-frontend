import {
  dispatch,
  getMediaItemById,
  getUserData,
  mediaApi,
  store,
  updateMediaItem,
} from '@zonofi/seller-rtk-store';
import { UploadToS3 } from '@zonofi/shared';

export const uploadMedia = async (mediaItem: any) => {
  let filename = '';
  let contentType = '';
  const user = getUserData(store?.getState());
  filename = `/${mediaItem?.contentUrl}`;
  contentType = `${mediaItem?.mimeType}`;
  const userId = user?.id;
  const channelId = mediaItem?.channelID;

  const file = {
    uri: mediaItem?.localPath,
    name: mediaItem?.contentUrl,
    type: contentType,
  };

  try {
    const getSignedUrlResponse: any = await dispatch(
      mediaApi.endpoints.getSignUrl.initiate({
        fileName: filename,
        type: contentType === 'application/pdf' ? 'image' : 'pdf',
        userId: userId,
        contentType: contentType,
        destination: mediaItem?.destination
          ? mediaItem.destination
          : 'channels',
        channelId,
        method: 'get',
        messageId: mediaItem?.messageID,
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
    return false;
  }
  return null;
};

export const publishMediaItems = async (messageData: any) => {
  let canPublish = true;
  if (
    messageData.contentType === 'image' ||
    messageData.contentType === 'document'
  ) {
    if (messageData.messageSubtype === 'FRWD') {
      const media = [];
      for (const mediaID of messageData.data.items) {
        const mediaItem = getMediaItemById(mediaID);
        const mediaItemCopy = { ...mediaItem };
        mediaItemCopy.localPath = '';
        mediaItemCopy.isLoading = false;
        media.push(mediaItemCopy);
      }
      messageData.data.items = media;
      return { messageData: messageData, canPublish: canPublish };
    } else {
      const media = [];
      for (const mediaID of messageData.data.items) {
        const mediaItem = getMediaItemById(mediaID);
        if (mediaItem) {
          if (
            mediaItem.storageStatus === 'F' ||
            mediaItem.storageStatus === 'UF'
          ) {
            dispatch(
              updateMediaItem({
                mediaID: mediaItem.mediaID,
                isLoading: true,
                storageStatus: 'P',
              })
            );
          }

          const isUploaded = await uploadMedia(mediaItem);
          if (isUploaded) {
            dispatch(
              updateMediaItem({
                mediaID: mediaItem?.mediaID,
                isLoading: false,
                storageStatus: 'U',
              })
            );
            // for receiver
            const mediaItemCopy = { ...mediaItem };
            mediaItemCopy.localPath = '';
            mediaItemCopy.isLoading = false;
            mediaItemCopy.storageStatus = 'P';
            media.push(mediaItemCopy);
          } else {
            canPublish = false;

            dispatch(
              updateMediaItem({
                mediaID: mediaItem.mediaID,
                isLoading: false,
                storageStatus: 'UF',
              })
            );
          }
        }
      }
      messageData.data.items = media;
      return { messageData: messageData, canPublish: canPublish };
    }
  }
  return { messageData: messageData, canPublish: canPublish };
};
