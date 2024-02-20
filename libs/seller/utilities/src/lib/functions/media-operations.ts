//@ts-nocheck
import {
  dispatch,
  getUserData,
  Media,
  mediaApi,
  Message,
  store,
  updateMessagesOld,
} from '@zonofi/seller-rtk-store';
import { UploadToS3 } from '@zonofi/shared';
import { InteractionManager } from 'react-native';
import { DocumentPickerWeb, ResizeImages } from '../assits';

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
      await UploadToS3(getSignedUrlResponse.data.presignedUrl, file);
    }
  } catch (error) {
    console.log(error, 'uploadError');
    return false;
  }
  return true;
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

  if (!receiver && messageData.media && messageData?.sType !== 'FRWD') {
    const mediaItems: Media[] = [];
    for (const media of messageData.media) {
      const isUploaded = await uploadMedia(media, messageData._id, receiver);
      mediaItems.push({
        ...media,
        sSts: isUploaded ? 'U' : 'UF',
      });
      canPublish = isUploaded;
    }
    messageData.media = mediaItems;
    dispatch(
      updateMessagesOld({
        messages: [messageData],
        channelID: messageData.cId,
      })
    );
    return {
      messageData: messageData,
      canPublish: canPublish,
    };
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

export const pickImagesWeb = async () => {
  console.log('in pick image', 1);
  const result = await DocumentPickerWeb.getDocumentAsync({
    type: 'image/pdf',
    multiple: true,
  });
  console.log('pick image result', result);
  if (result.type === 'success') {
    const { output } = result;
    // setIsModalImage(true);
    console.log('pick image result 1', output);
    const media = [];

    for (let index = 0; index < output.length; index++) {
      // output.forEach(async (file) => {
      const file = output[index];
      console.log('pick image result 2', file);
      const resizedPics = await ResizeImages([file]);
      const data = {
        path:
          file.file.type === 'application/pdf' ? file.uri : resizedPics[0].path,
        // path: file.uri,
        mime: file.file.type,
        contentUrl: file.file.name,
      };
      console.log('pick data', data);
      media.push(data);
    }
    console.log('pick data 1', media);
    return media;
  }
  return null;
};
