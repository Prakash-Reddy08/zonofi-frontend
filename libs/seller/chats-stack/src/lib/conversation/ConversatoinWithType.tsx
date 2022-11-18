import React, { useState } from 'react';
// import { View, Platform, Text } from 'react-native';

// import moment from 'moment';
// import { GiftedChat } from 'react-native-gifted-chat';
// import EStyleSheet from 'react-native-extended-stylesheet';
// import _ from 'lodash';
// import Icon from 'react-native-easy-icon';
// // import {
// //   createUUID,
// //   isWeb,
// //   DocumentDownloader,
// //   ResizeImages,
// //   DocumentPickerMobile,
// //   mediaService,
// //   AnalyticsService,
// //   envConfig,
// //   DocumentPickerWeb,
// // } from '@zonofi/seller-helpers';
// import CustomInputToolbar from './ChatComponents/CustomInputToolbar';
// import MobileActionModal from '../MobileActionModal';
// import { useTheme } from 'react-native-paper';
// // import ImagePicker from 'react-native-image-crop-picker';
// import ImageModal from './ChatComponents/ImageModal';
// // import { mediaOperations } from '@zonofi/seller-store';
// import PreviewImageOverlay from './ChatComponents/PreviewImageOverlay';
// import { useLinkTo } from '@react-navigation/native';
// import DocumentPreview from './ChatComponents/DocumentPreview';
// import LoadEarlier from './ChatComponents/LoadEarlier';
// import ChatMessage from './ChatComponents/ChatMessage';
// import ChatFooter from './ChatComponents/ChatFooter';
// import ThreadAvtar from './ThreadAvtar';
// import {
//   filePickerWeb,
//   parseAndDispatchMessage,
//   parseFilesToMediaArray,
//   useAppSelector,
// } from '@zonofi/seller-utilities';
// import {
//   addChannelMessages,
//   getChannelById,
//   getMessagesByChannelID,
//   getUserData,
//   MessageModel,
//   sampleThreadsData,
//   deleteChannelMessagesFromUI,
//   getMediaItemById,
// } from '@zonofi/seller-rtk-store';

// export interface ConversationProps {
//   channelID: string;
// }

// export const Conversation: React.FC<ConversationProps> = ({ channelID }) => {
//   const theme = useTheme();
//   const linkTo = useLinkTo();
//   const channel = getChannelById(channelID);
//   const user = useAppSelector(getUserData);
//   const threadsData = sampleThreadsData;
//   const messages = getMessagesByChannelID(channelID).map(
//     (message: MessageModel) => {
//       return {
//         ...message,
//         user: { ...message?.user, _id: message?.user?.id },
//       };
//     }
//   );
//   const [isHovered, setIsHovered] = useState(false);
//   const [selectedMsgId, setSelectedMsgId] = useState('');
//   const [isModalVisible, setIsModalVisible] = useState(false);
//   const [selectedImages, setSelectedImages] = useState([]);
//   const [imageText, setImageText] = useState('');
//   const [previewImages, setPreviewImages] = useState([]);
//   const [isActionSheet, setIsActionSheet] = useState(false);

//   const onChangeImageText = (text: string) => {
//     setImageText(text);
//   };

//   let {
//     // messages,
//     // user,
//     // navigation,
//     // channel,
//     handleSelectedMessage,
//     selectedMessage,
//     handleReply,
//     replyingFor,
//     resetReplyingFor,
//     // deleteChannelMessagesFromUI,
//     onShowOverlay,
//     isModalImage,
//     onShowPreviewImage,
//     isPreviewImageModalActive,
//     onShowPreviewDocuments,
//     setIsDocumentModalActive,
//     isPreviewDocuments,
//     modeType,
//     // threadsData,
//     hideInput,
//   } = props;

//   var viewThread;
//   var validateDelete =
//     selectedMessage?.user?.workspaceId === user?.workspaceId ? true : false;
//   if (selectedMessage?.data?.channelType === 'TH') {
//     viewThread = true;
//   } else {
//     if (selectedMessage?.data?.threadId) {
//       viewThread = false;
//     } else {
//       viewThread = true;
//     }
//   }

//   const onSend = (messages: MessageModel[]) => {
//     messages.map((message) =>
//       parseAndDispatchMessage(
//         user,
//         message,
//         channelID,
//         channel.channelType,
//         replyingFor,
//         resetReplyingFor
//       )
//     );
//   };

//   //storeAndSendFiles
//   const storeAndSendImages = (selectedFiles = []) => {
//     const { media, messageID } = parseFilesToMediaArray(
//       selectedFiles,
//       channelID,
//       channel.channelType,
//       selectedImages,
//       false
//     );
//     onSend([
//       {
//         _id: messageID,
//         text: imageText ?? '',
//         createdAt: moment().valueOf(),
//         contentType:
//           media[0].mimeType === 'application/pdf' ? 'document' : 'image',
//         status: 'unseen',
//         data: {
//           items: media,
//           channelType: channel.channelType,
//         },
//         messageType: '',
//       },
//     ]);
//     onShowOverlay(false);
//     setSelectedImages([]);
//     setImageText('');
//   };
//   const storeAndSendWebImages = (selectedFiles = []) => {
//     const { media, messageID } = parseFilesToMediaArray(
//       selectedFiles,
//       channelID,
//       channel.channelType,
//       selectedImages,
//       true
//     );
//     if (media.length) {
//       onSend([
//         {
//           _id: messageID,
//           text: imageText ?? '',
//           createdAt: moment().valueOf(),
//           contentType:
//             media[0].mimeType === 'application/pdf' ? 'document' : 'image',
//           status: 'unseen',
//           messageType: '',
//           data: {
//             items: media,
//           },
//         },
//       ]);
//       onShowOverlay(false);
//       setSelectedImages([]);
//       setImageText('');
//     }
//   };
//   const onDeleteMessage = (message: MessageModel) => {
//     deleteChannelMessagesFromUI({
//       channelID: channel.id,
//       messagesMap: [message],
//       deleteForEveryone: true,
//     });
//     setIsModalVisible(false);
//     setIsHovered(false);
//   };
//   const onForwardMessage = (message: MessageModel) => {
//     const selectedMsgId = message._id;
//     if (!isWeb()) {
//       linkTo(`/admin/channels/forward?messageID=${selectedMsgId}`);
//       setIsModalVisible(false);
//       setIsHovered(false);
//     } else {
//       let url = `/forward?messageID=${selectedMsgId}`;
//       //NEED TO CHECK
//       //   props.openForwardModal({
//       //     param: 'rootModal',
//       //     value: { visible: true, url },
//       //   });
//     }
//   };

//   const onShareToWhatsapp = (message: MessageModel, mediaId = null) => {
//     AnalyticsService.logEvent({
//       category: 'Chat',
//       action: 'chat_share_to_whatsapp_clicked',
//     });
//     const onShareSuccess = () => {
//       AnalyticsService.logEvent({
//         category: 'Chat',
//         action: 'chat_share_to_whatsapp_success',
//       });
//       setIsModalVisible(false);
//       setIsHovered(false);
//     };

//     const onShareFailure = () => {
//       AnalyticsService.logEvent({
//         category: 'Chat',
//         action: 'chat_share_to_whatsapp_failure',
//       });
//       setIsModalVisible(false);
//       setIsHovered(false);
//     };

//     if (message?.contentType === 'text') {
//       DocumentDownloader.shareTextMessages(
//         message.text,
//         onShareSuccess,
//         onShareFailure
//       );
//     } else {
//       //Check type of items
//       mediaId = message?.data?.items[0] ?? mediaId;
//       if (mediaId) {
//         const mediaItem = getMediaItemById(mediaId);
//         const onSuccess = (url: string) => {
//           DocumentDownloader.downloadAndShareFile(
//             {
//               linkSource: url,
//               fileName: `${mediaItem.messageID}_${mediaItem.contentUrl}`,
//               mime: mediaItem.mimeType,
//             },
//             onShareSuccess,
//             onShareFailure
//           );
//         };
//         const onError = (err) => {
//           console.log('Error signing url', err);
//         };
//         //TO-DO
//         // mediaService.downloadMediaWeb(mediaItem, onSuccess, onError);
//       } else {
//         //TO-DO
//         //Show Modal
//       }
//     }
//   };

//   const pickImage = async () => {
//     console.log('in pick image', 1);
//     const { getDocumentAsync } = filePickerWeb();
//     const result = await getDocumentAsync({
//       type: 'image/*,.pdf',
//       multiple: true,
//     });
//     if (result.type === 'success') {
//       const { output } = result;
//       let media = [];
//       for (let index = 0; index < output.length; index++) {
//         const file = output[index];
//         let data = {
//           path: file.uri,
//           mime: file.file.type,
//           contentUrl: file.file.name,
//           size: file.file.size,
//         };
//         if (file.file.type.startsWith('image')) {
//           const resizedPics = await ResizeImages([file]);
//           //@ts-ignore
//           data = {
//             path: resizedPics[0].path,
//             mime: file.file.type,
//             contentUrl: file.file.name,
//           };
//         }
//         media.push(data);
//       }
//       let array = [...selectedImages, ...media];

//       setSelectedImages(array);
//       if (array[0].mime === 'application/pdf') {
//         console.log('inside application', array, selectedImages);
//         // storeAndSendWebImages(array);
//         onShowPreviewDocuments(true);
//         onShowOverlay(false);
//       } else {
//         onShowOverlay(true);
//       }
//     }
//   };
//   const renderChatFooter = () => {
//     return <ChatFooter {...props}></ChatFooter>;
//   };
//   const renderMessage = (props) => {
//     console.log(props, 'PROPSW123');
//     return (
//       <View>
//         <ChatMessage
//           {...props}
//           onDeleteMessage={onDeleteMessage}
//           onForwardMessage={onForwardMessage}
//           setIsModalVisible={setIsModalVisible}
//           setPreviewImages={setPreviewImages}
//           isHovered={isHovered}
//           selectedMsgId={selectedMsgId}
//           setIsHovered={setIsHovered}
//           handleSelectedMessage={handleSelectedMessage}
//           handleReply={handleReply}
//           modeType={modeType}
//           user={user}
//           onShowPreviewImage={onShowPreviewImage}
//           channel={channel}
//           selectedMessage={selectedMessage}
//           threadsData={threadsData}
//           renderReply={channel?.channelType !== 'C'}
//         />
//         <Text></Text>
//       </View>
//     );
//   };

//   const pickDocumentsForMobile = async () => {
//     const result = await DocumentPickerMobile.getDocumentAsync();
//     if (result) {
//       let media = [
//         {
//           path: result.path,
//           mime: result.mime,
//           contentUrl: result.contentUrl,
//           size: result.size,
//         },
//       ];
//       onShowPreviewDocuments(true);
//       setSelectedImages(media);
//     }
//   };
//   const renderInputToolbar = () => {
//     const channelTypeCheck = ['C', 'T', 'P', 'TH'];
//     if (
//       channel?.appId !== 'ORDAPP01' &&
//       channel?.appId !== 'CLMAPP01'
//       //   ||
//       // channelTypeCheck.includes(channel?.channelType)
//     ) {
//       return (
//         <CustomInputToolbar
//           {...props}
//           navigation={navigation}
//           user={user}
//           replyingFor={replyingFor}
//           pickImagesFromGallery={pickImage}
//           onOpenActionSheet={() => setIsActionSheet(true)}
//           renderSend={true}
//           storeAndSend={onSend}
//           channel={channel}
//           hideInput={hideInput}
//         />
//       );
//     } else {
//       return null;
//     }
//   };
//   const renderLoadEarlier = () => {
//     if (channel.channelType === 'TH') {
//       return <ThreadAvtar {...props} />;
//     } else {
//       return <LoadEarlier {...props} />;
//     }
//   };

//   const downloadFile = (mediaID) => {
//     console.log('download', mediaID);
//     //@ts-ignore
//     let mediaItem = mediaOperations.getMediaItemById(mediaID);
//     if (isWeb()) {
//       DocumentDownloader.downloadFile(
//         mediaItem.localPath,
//         `${mediaItem.messageID}_${mediaItem.contentUrl}`,
//         mediaItem.mimeType
//       );
//     } else {
//       const onSuccess = (url) => {
//         DocumentDownloader.downloadFile(
//           url,
//           `${mediaItem.messageID}_${mediaItem.contentUrl}`,
//           mediaItem.mimeType
//         );
//       };
//       const onError = () => {};
//       mediaService.downloadMediaWeb(mediaItem, onSuccess, onError);
//     }
//   };
//   const handleDeleteImage = (image) => {
//     let images = selectedImages.filter((item) => {
//       return item !== image;
//     });
//     setSelectedImages(images);
//   };
//   const renderScrollToBottomComponent = () => {
//     return <Icon type="antdesign" name="arrowdown" size={24} color="black" />;
//   };

//   const messageActionButtons = [
//     viewThread && { title: 'Reply Message', type: 'reply' },
//     { title: 'Forward Message', type: 'forward' },
//     ...(!isWeb() &&
//     (selectedMessage.contentType === 'text' ||
//       selectedMessage.data?.items?.length < 2)
//       ? [
//           {
//             title: 'Share',
//             type: 'share',
//           },
//         ]
//       : []),
//     ,
//     validateDelete && { title: 'Delete Message', type: 'delete' },
//     { title: 'Cancel', type: 'cancel' },
//   ];

//   // helper method that is sends a message
//   console.log('isModalImage', isModalImage);
//   return (
//     <View
//       //@ts-ignore
//       className="tooltipBoundary"
//       style={{
//         flex: 1,
//       }}
//     >
//       <GiftedChat
//         messages={
//           messages?.length > 0
//             ? messages.filter((m) => m.storageStatus !== 'DEL2')
//             : []
//         }
//         renderMessage={(props) => {
//           console.log(props, 'PROPSEE');
//           return renderMessage(props);
//         }}
//         renderAvatar={null}
//         onSend={onSend}
//         user={{
//           _id: user.id, // sent messages should have same user.id
//         }}
//         renderChatFooter={
//           channel?.appId !== 'ORDAPP01' &&
//           channel?.appId !== 'CLMAPP01' &&
//           renderChatFooter
//         }
//         // renderChatEmpty={() => <View style={{ height: 50 }} />}
//         renderInputToolbar={renderInputToolbar}
//         extraData={{
//           user,
//           replyingFor,
//           _id: user.id,
//         }}
//         renderLoadEarlier={renderLoadEarlier}
//         loadEarlier={true}
//         scrollToBottom={true}
//         scrollToBottomStyle={
//           isWeb() && {
//             opacity: 0.9,
//             elevation: 1,
//             position: 'absolute',
//             right: 10,
//             bottom: 26,
//             zIndex: 999,
//             height: 40,
//             width: 40,
//             borderRadius: 20,
//             backgroundColor: '#fff',
//             alignItems: 'center',
//             justifyContent: 'center',
//             shadowColor: '#000',
//             shadowOpacity: 0.5,
//             shadowOffset: { width: 0, height: 0 },
//             shadowRadius: 1,
//           }
//         }
//         scrollToBottomComponent={isWeb() && renderScrollToBottomComponent}
//       />
//       {isModalImage && (
//         <View
//           style={{
//             position: 'absolute',
//             bottom: 0,
//             flex: 1,
//             left: 0,
//             right: 0,
//           }}
//         >
//           <ImageModal
//             images={selectedImages}
//             storeAndSendImages={storeAndSendImages}
//             storeAndSendWebImages={storeAndSendWebImages}
//             onChangeImageText={onChangeImageText}
//             imageText={imageText}
//             avatar={channel?.avatar}
//             title={channel?.channelName ?? 'unknown'}
//             membersCount={channel?.membersCount ?? 0}
//             accessType={channel?.accessType}
//             onCloseModal={() => {
//               setSelectedImages([]);
//               onShowOverlay(false);
//             }}
//             onAddmoreImages={() => {
//               if (isWeb()) {
//                 pickImage();
//               } else {
//                 // ImagePicker.openPicker({
//                 //   multiple: true,
//                 //   mediaType: 'photo',
//                 // }).then(async (images) => {
//                 //   const resizedPics = await ResizeImages(images);
//                 //   let array = [...selectedImages, ...resizedPics];
//                 //   setSelectedImages(array);
//                 // });
//               }
//             }}
//             handleDeleteImage={handleDeleteImage}
//           />
//         </View>
//       )}
//       {isPreviewImageModalActive && (
//         <View
//           style={{
//             position: 'absolute',
//             top: 0,
//             flex: 1,
//             left: 0,
//             right: 0,
//           }}
//         >
//           <PreviewImageOverlay
//             mediaIDs={previewImages}
//             avatar={channel?.avatar}
//             title={channel?.channelName ?? 'unknown'}
//             membersCount={channel?.membersCount ?? 0}
//             accessType={channel?.accessType}
//             onCloseModal={() => onShowPreviewImage(false)}
//             // onForward={() => {}}
//             onDownload={downloadFile}
//             onShareToWhatsapp={(mediaId) => onShareToWhatsapp(null, mediaId)}
//           />
//         </View>
//       )}
//       {isActionSheet && (
//         <MobileActionModal
//           isModalVisible={isActionSheet}
//           onPressGallery={() => {
//             setIsActionSheet(false);
//             // ImagePicker.openPicker({
//             //   multiple: true,
//             //   mediaType: 'photo',
//             // }).then(async (images) => {
//             //   const resizedPics = await ResizeImages(images);
//             //   setSelectedImages(resizedPics);
//             //   onShowOverlay(true);
//             // });
//           }}
//           onPressCamera={() => {
//             setIsActionSheet(false);
//             // ImagePicker.openCamera({
//             //   useFrontCamera: true,
//             // })
//             //   .then(async (image) => {
//             //     const resizedPics = await ResizeImages(image);
//             //     setSelectedImages(resizedPics);
//             //     onShowOverlay(true);
//             //   })
//             //   .catch((e) => console.log(e));
//           }}
//           onModalClose={() => setIsActionSheet(false)}
//           onPressDocument={() => {
//             setIsActionSheet(false);
//             pickDocumentsForMobile();
//           }}
//           actionButton={[
//             { title: 'Camera', type: 'camera' },
//             { title: 'Gallery', type: 'gallery' },
//             { title: 'Document', type: 'document' },
//             { title: 'Cancel', type: 'cancel' },
//           ]}
//         />
//       )}
//       {isModalVisible && (
//         <MobileActionModal
//           isModalVisible={isModalVisible}
//           onModalClose={() => setIsModalVisible(false)}
//           onDeleteMessage={() => onDeleteMessage(selectedMessage)}
//           onForwardMessage={() => onForwardMessage(selectedMessage)}
//           handleReply={() => {
//             setIsModalVisible(false);
//             handleReply(selectedMessage);
//           }}
//           onShareToWhatsapp={() => onShareToWhatsapp(selectedMessage)}
//           actionButton={messageActionButtons}
//         />
//       )}
//       {isPreviewDocuments && (
//         <DocumentPreview
//           images={selectedImages}
//           isPreviewDocuments={isPreviewDocuments}
//           storeAndSendImages={storeAndSendImages}
//           storeAndSendWebImages={storeAndSendWebImages}
//           onCloseModal={() => {
//             setSelectedImages([]);
//             onShowPreviewDocuments(false);
//           }}
//           onSuccessModal={() => {
//             onShowPreviewDocuments(false);
//             if (!isWeb()) {
//               storeAndSendImages();
//             } else {
//               storeAndSendWebImages();
//             }
//           }}
//           title={channel?.channelName ?? 'unknown'}
//         />
//       )}
//     </View>
//   );
// };
// const styles = EStyleSheet.create({
//   headerText: {
//     fontSize: 14,
//     margin: 10,
//   },
//   menuContent: {
//     color: '#000',
//     padding: 2,
//     fontSize: 14,
//   },
//   footerInputStyle: {
//     marginTop: isWeb() ? '30rem' : 30,
//   },
//   footerLeftLine: {
//     // height: 65,
//     // width: 5,
//     // backgroundColor: '#3683c1',
//   },
//   closeIcon: {
//     paddingTop: Platform.select({
//       android: '15rem',
//       web: '5rem',
//     }),
//   },
//   time: {
//     fontSize: Platform.select({
//       ios: '12rem',
//       android: '12rem',
//       web: '10rem',
//     }),
//     alignItems: 'center',
//     justifyContent: 'center',
//     color: '#9295a5',
//     fontFamily: Platform.select({
//       ios: 'FiraSans-Regular',
//       android: 'FiraSans-Regular',
//       web: 'Fira Sans, sans-serif',
//     }),
//     letterSpacing: '1.2rem',
//   },
//   editIcon: {
//     marginRight: '10rem',
//   },
// });
