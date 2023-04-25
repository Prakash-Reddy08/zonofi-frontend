
// removed seller store

// import { userOperations, Api } from '@zonofi/seller-store';
import {
  UploadToS3New,
  UploadToS3,
  InteractionManager,
  DocumentPickerWeb,
  ResizeImages,
} from '../../lib';
// import UploadToS3New from '../UploadToS3New';
// import UploadToS3 from '../UploadToS3';
// import InteractionManager from '../InteractionManager';
// import DocumentPickerWeb from '../Documents/DocumentPicker.web';
// import { ResizeImages } from '../ResizeImages/ResizeImages';
// import Api from '../Middlewares/Api';
class MediaService {
  // uploadMedia = async (mediaItem: any) => {
  //   console.log('upload media entered', mediaItem);

  //   // Getting signed url

  //   let filename = '';
  //   let contentType = '';

  //   const user = userOperations.getUser();

  //   filename = `/${mediaItem?.contentUrl}`;
  //   contentType = `${mediaItem?.mimeType}`;
  //   const userId = user.id;
  //   const channelId = mediaItem?.channelID;

  //   const file = {
  //     uri: mediaItem?.localPath,
  //     name: mediaItem?.contentUrl,
  //     type: contentType,
  //   };

  //   try {
  //     const getSignedUrlResponse = await Api.post('sign/url', {
  //       fileName: filename,
  //       type: contentType === 'application/pdf' ? 'image' : 'pdf',
  //       userId,
  //       contenttype: contentType,
  //       destination: mediaItem?.destination
  //         ? mediaItem.destination
  //         : 'channels',
  //       method: 'put',
  //       channelId,
  //       messageId: mediaItem?.messageID,
  //     });

  //     console.log('got presigned Url', getSignedUrlResponse.data.presignedUrl);

  //     if (getSignedUrlResponse.data.presignedUrl) {
  //       console.log(' uploading to S3', {
  //         filename,
  //         type: contentType === 'application/pdf' ? 'image' : 'pdf',
  //         userId,
  //         contenttype: contentType,
  //         destination: mediaItem?.destination
  //           ? mediaItem?.destination
  //           : 'channels',
  //         method: 'put',
  //         channelId,
  //       });
  //       const isUploaded = await UploadToS3(
  //         getSignedUrlResponse.data.presignedUrl,
  //         file
  //       );

  //       if (isUploaded) {
  //         console.log('uploading success');

  //         return true;
  //       } else {
  //         return false;
  //       }
  //     }
  //   } catch (error) {
  //     console.log('upload failed', error);

  //     return false;
  //     // throw error;
  //   }
  //   return null;
  // };

  // uploadMediaWeb = async (mediaItem: any) => {
  //   console.log('upload media entered', mediaItem);
  //   const lastIndex = mediaItem?.contentUrl.lastIndexOf('.');
  //   let filename = '';
  //   let contentType = '';

  //   const user = userOperations.getUser();

  //   filename = `/${mediaItem?.contentUrl}`;
  //   contentType = `${mediaItem?.mimeType}`;
  //   const userId = user.id;
  //   const channelId = mediaItem?.channelID;

  //   const file = {
  //     uri: mediaItem?.localPath,
  //     name: mediaItem?.contentUrl,
  //     type: contentType,
  //   };

  //   try {
  //     let getSignedUrlResponse = undefined;
  //     if (mediaItem?.workspaceId) {
  //       getSignedUrlResponse = await Api.post('sign/url', {
  //         fileName: filename,
  //         type: contentType === 'application/pdf' ? 'image' : 'pdf',
  //         workspaceId: mediaItem?.workspaceId,
  //         contenttype: contentType,
  //         destination: mediaItem?.destination,
  //         method: 'put',
  //       });
  //     } else {
  //       getSignedUrlResponse = await Api.post('sign/url', {
  //         fileName: filename,
  //         type: contentType === 'application/pdf' ? 'image' : 'pdf',
  //         userId,
  //         contenttype: contentType,
  //         destination: mediaItem?.destination
  //           ? mediaItem.destination
  //           : 'channels',
  //         method: 'put',
  //         channelId,
  //         messageId: mediaItem?.messageID,
  //       });
  //     }

  //     if (getSignedUrlResponse.data.presignedUrl) {
  //       console.log(' uploading to S3', {
  //         filename,
  //         type: contentType === 'application/pdf' ? 'image' : 'pdf',
  //         userId,
  //         contenttype: contentType,
  //         destination: 'channels',
  //         method: 'put',
  //         channelId,
  //       });
  //       const isUploaded = await UploadToS3New(
  //         getSignedUrlResponse.data.presignedUrl,
  //         file
  //       );

  //       if (isUploaded) {
  //         console.log('uploading success');

  //         return true;
  //       } else {
  //         return false;
  //       }
  //     }
  //   } catch (error) {
  //     console.log('upload failed', error);

  //     return false;
  //     // throw error;
  //   }
  //   return false;
  // };

  // downloadMediaWeb = async (mediaItem, onSuccess, onError) => {
  //   console.log('download media web entered', mediaItem);

  //   // Getting signed url

  //   let filename = '';
  //   let contentType = '';

  //   const user = userOperations.getUser();

  //   filename = `/${mediaItem?.contentUrl}`;
  //   contentType = `${mediaItem?.mimeType}`;
  //   const userId = user.id;
  //   const channelId = mediaItem?.channelID;

  //   // const file = {
  //   //   uri: msg.localPath,
  //   //   name: dataName,
  //   //   type: contentType,
  //   // };

  //   try {
  //     const getSignedUrlResponse = await Api.post('sign/url', {
  //       fileName: filename,
  //       type: contentType === 'application/pdf' ? 'image' : 'pdf',
  //       userId,
  //       contenttype: contentType,
  //       destination: mediaItem?.destination
  //         ? mediaItem.destination
  //         : 'channels',
  //       method: 'get',
  //       channelId,
  //       messageId: mediaItem?.messageID ?? '',
  //     });

  //     console.log('got presigned Url', getSignedUrlResponse.data.presignedUrl);

  //     if (getSignedUrlResponse.data.presignedUrl) {
  //       onSuccess(getSignedUrlResponse.data.presignedUrl);
  //     } else {
  //       onError();
  //     }
  //   } catch (error) {
  //     console.log('download failed', error);
  //     onError();
  //     return false;
  //     // throw error;
  //   }
  //   return false;
  // };

  // getDocumentUrl = async (mediaItem, onSuccess, onError) => {
  //   console.log('download media web entered', mediaItem);

  //   // Getting signed url 2

  //   let filename = '';
  //   let contentType = '';

  //   const user = userOperations.getUser();

  //   filename = `${mediaItem?.contentUrl}`;
  //   contentType = `${mediaItem?.mimeType}`;
  //   const userId = user.id;
  //   const channelId = mediaItem?.channelID;

  //   try {
  //     const getSignedUrlResponse = await Api.post('sign/url', {
  //       fileName: filename,
  //       type: contentType === 'application/pdf' ? 'pdf' : 'image',
  //       userId,
  //       contenttype: contentType,
  //       destination: mediaItem?.destination
  //         ? mediaItem.destination
  //         : 'documents',
  //       method: 'get',
  //       channelId,
  //       // messageId: mediaItem?.messageID ?? '',
  //     });

  //     console.log('got presigned Url', getSignedUrlResponse.data.presignedUrl);

  //     if (getSignedUrlResponse.data.presignedUrl) {
  //       onSuccess(getSignedUrlResponse.data.presignedUrl);
  //     } else {
  //       onError();
  //     }
  //   } catch (error) {
  //     console.log('download failed', error);
  //     onError();
  //     return false;
  //     // throw error;
  //   }
  //   return false;
  // };

  // getDownloadUrlAndHeaders = async (mediaItem, onSuccess, onError) => {
  //   console.log('entered download Media', mediaItem);
  //   InteractionManager.runAfterInteractions(async () => {
  //     //   const isImageSent = tempMsg.user._id === user._id;
  //     // const lastIndex = tempMsg.contentUrl.lastIndexOf('.');
  //     // const fileExt = tempMsg.contentUrl.substr(lastIndex + 1);

  //     // Getting signed url

  //     let filename = '';
  //     let contentType = '';
  //     filename = `/${mediaItem?.contentUrl}`;
  //     contentType = `${mediaItem?.mimeType}`;

  //     let getSignedUrlResponse;
  //     try {
  //       getSignedUrlResponse = await Api.post('sign/headers', {
  //         destination: mediaItem?.destination
  //           ? mediaItem?.destination
  //           : 'channels',
  //         channelId: mediaItem?.channelID,
  //         fileName: filename,
  //         method: 'GET',
  //         contentType,
  //         messageId: mediaItem?.messageID,
  //       });

  //       console.log(
  //         'presigned Url success',
  //         getSignedUrlResponse.data.uri,
  //         getSignedUrlResponse.data.headers
  //       );
  //       onSuccess({
  //         uri: getSignedUrlResponse.data.uri,
  //         headers: getSignedUrlResponse.data.headers,
  //       });
  //     } catch (e) {
  //       console.log('presigned Url error', e);
  //       onError();
  //       setTimeout(() => {}, 2000);
  //     }
  //   });
  // };

  // pickImagesWeb = async () => {
  //   console.log('in pick image', 1);
  //   const result = await DocumentPickerWeb.getDocumentAsync({
  //     type: 'image/pdf',
  //     multiple: true,
  //   });
  //   console.log('pick image result', result);
  //   if (result.type === 'success') {
  //     const { output } = result;
  //     // setIsModalImage(true);
  //     console.log('pick image result 1', output);
  //     const media = [];

  //     for (let index = 0; index < output.length; index++) {
  //       // output.forEach(async (file) => {
  //       const file = output[index];
  //       console.log('pick image result 2', file);
  //       const resizedPics = await ResizeImages([file]);
  //       const data = {
  //         path:
  //           file.file.type === 'application/pdf'
  //             ? file.uri
  //             : resizedPics[0].path,
  //         // path: file.uri,
  //         mime: file.file.type,
  //         contentUrl: file.file.name,
  //       };
  //       console.log('pick data', data);
  //       media.push(data);
  //     }
  //     console.log('pick data 1', media);
  //     return media;
  //   }
  //   return null;
  // };

  // convertIntTo2DigitStr = (num) => {
  //   const strNumber = `${num}`;
  //   const pad = '00';
  //   const finalStringNum =
  //     pad.substring(0, pad.length - strNumber.length) + strNumber;
  //   return finalStringNum;
  // };
}

export const mediaService = new MediaService();
