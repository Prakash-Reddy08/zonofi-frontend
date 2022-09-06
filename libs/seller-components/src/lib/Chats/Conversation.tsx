import React, { useState } from 'react';
import { View, Platform, Text } from 'react-native';
import moment from 'moment';
import { GiftedChat } from 'react-native-gifted-chat';
import EStyleSheet from 'react-native-extended-stylesheet';
import _ from 'lodash';
import { AntDesign } from '@expo/vector-icons';
import { createUUID } from '../../Common/Utils/createUUID';
import CustomInputToolbar from './ChatComponents/CustomInputToolbar';
import MobileActionModal from '../../Common/Components/MobileActionModal';
import { useTheme } from 'react-native-paper';
import { isWeb } from '../../Common/Utils/config';
// import ImagePicker from 'react-native-image-crop-picker';
import { DocumentDownloader, ResizeImages } from '../../Common/Utils';
import DocumentPickerWeb from '../../Common/Utils/Documents/DocumentPicker.web';
import DocumentPickerMobile from '../../Common/Utils/Documents/DocumentPicker.native';
import ImageModal from './ChatComponents/ImageModal';
import { mediaOperations } from '../../State/Ducks/Media';
import PreviewImageOverlay from './ChatComponents/PreviewImageOverlay';
import { mediaService } from '../../Media/MediaService';
import { useLinkTo } from '@react-navigation/native';
import DocumentPreview from './ChatComponents/DocumentPreview';
import LoadEarlier from './ChatComponents/LoadEarlier';
import ChatMessage from './ChatComponents/ChatMessage';
import ChatFooter from './ChatComponents/ChatFooter';
import ThreadAvtar from './Threads/ThreadAvtar';
import { AnalyticsService } from '../../Analytics';
import { envConfig } from '../../Config/envConfig';

const env = envConfig.getConfigValue('ENV');
const Conversation = (props) => {
  const theme = useTheme();
  const linkTo = useLinkTo();
  const { colors, fonts, fontSize } = theme;
  console.log('props in chat', props);
  let {
    messages,
    user,
    navigation,
    channelItem,
    handleSelectedMessage,
    selectedMessage,
    handleReply,
    replyingFor,
    resetReplyingFor,
    deleteChannelMessagesFromUI,
    onShowOverlay,
    isModalImage,
    onShowPreviewImage,
    isPreviewImageModalActive,
    onShowPreviewDocuments,
    setIsDocumentModalActive,
    isPreviewDocuments,
    modeType,
    threadsData,
    hideInput,
  } = props;

  if (channelItem?.appId === 'CLMAPP01') {
    // messages = JSON.parse(`[
    //     {
    //         "contentUrl": "",
    //         "status": "RCVDACKD",
    //         "contentType": "",
    //         "received": false,
    //         "text": "The Claim Template for the month of August has been generated. Raise the required Claim by 25th September",
    //         "channelID": "408e4120-8352-4366-a40f-f66aedce9b61",
    //         "senderID": "fccfcd59-9f4d-4992-99f6-8871383acc0c",
    //         "localPath": "",
    //         "messageType": "CLM",
    //         "system": true,
    //         "user": {
    //             "city": null,
    //             "subtitle": null,
    //             "firstName": "Claims Bot",
    //             "mobile": null,
    //             "lastName": null,
    //             "email": null,
    //             "userType": "BOT",
    //             "address": null,
    //             "profilePic": "https://zono-media-public-stage.s3.ap-south-1.amazonaws.com/users/fccfcd59-9f4d-4992-99f6-8871383acc0c.jpeg",
    //             "id": "fccfcd59-9f4d-4992-99f6-8871383acc0c",
    //             "_id": "fccfcd59-9f4d-4992-99f6-8871383acc0c"
    //         },
    //         "data": {
    //             "status": "Active",
    //             "claimNo": "6738829",
    //             "totalActivities": 5
    //         },
    //         "_v": "v1",
    //         "isChannel": true,
    //         "messageSubType": "",
    //         "_id": "c9900ae5-14d8-41fa-8db7-6c2a9d8cf2f7",
    //         "storageStatus": "active",
    //         "createdAt": 1631523568000,
    //         "isInDB": false
    //     },
    //     {
    //         "contentUrl": "",
    //         "status": "RCVDACKD",
    //         "contentType": "",
    //         "received": false,
    //         "text": "Claim Template for the month of August has been submitted and is pending for approval from ABI’s end.",
    //         "channelID": "408e4120-8352-4366-a40f-f66aedce9b61",
    //         "senderID": "fccfcd59-9f4d-4992-99f6-8871383acc0c",
    //         "localPath": "",
    //         "messageType": "CLM",
    //         "system": true,
    //         "user": {
    //             "city": null,
    //             "subtitle": null,
    //             "firstName": "Claims Bot",
    //             "mobile": null,
    //             "lastName": null,
    //             "email": null,
    //             "userType": "BOT",
    //             "address": null,
    //             "profilePic": "https://zono-media-public-stage.s3.ap-south-1.amazonaws.com/users/fccfcd59-9f4d-4992-99f6-8871383acc0c.jpeg",
    //             "id": "fccfcd59-9f4d-4992-99f6-8871383acc0c",
    //             "_id": "fccfcd59-9f4d-4992-99f6-8871383acc0c"
    //         },
    //         "data": {
    //             "status": "Pending for ABI approval",
    //             "claimNo": "6738829",
    //             "totalClaimedAmt": "Rs. 10,000",
    //             "claimedActivities": 5
    //         },
    //         "_v": "v1",
    //         "isChannel": true,
    //         "messageSubType": "",
    //         "_id": "c9900ae5-14d8-41fa-8db7-6c2a9d8cf2f7",
    //         "storageStatus": "active",
    //         "createdAt": 1631523568000,
    //         "isInDB": false
    //     }
    // ]`);
    console.log('Claim messages', messages);
  }
  if (channelItem?.appId === 'ORDAPP01') {
    console.log('Order messages', messages);
  }
  const [isHovered, setIsHovered] = useState(false);
  const [selectedMsgId, setSelectedMsgId] = useState('');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedImages, setSelectedImages] = useState([]);
  const [imageText, setImageText] = useState('');
  const [previewImages, setPreviewImages] = useState([]);
  const [isActionSheet, setIsActionSheet] = useState(false);

  var viewThread;
  var validateDelete =
    selectedMessage?.user?.workspaceId === user?.workspaceId ? true : false;
  if (selectedMessage?.data?.channelType === 'TH') {
    viewThread = true;
  } else {
    if (selectedMessage?.data?.threadId) {
      viewThread = false;
    } else {
      viewThread = true;
    }
  }
  const formatAndStoreMessage = (message = {}, channelID) => {
    const userData = user;
    const userToContactData = {
      mobile: userData.mobile,
      firstName: userData.firstName,
      lastName: userData.lastName,
      company: userData.company,
      email: userData.email,
      id: userData.id,
      avatar: userData.avatar,
      name: userData.name,
      isTappitUser: true,
      inPhoneBook: true,
      systemFirstName: userData.firstName,
      systemLastName: '',
      lastAccessedTime: 0,
      city: userData.city,
      subtitle: userData.subtitle,
      workspaceId: userData.workspaceId,
    };
    const buildRecipients = [];
    const newMsgID = message._id || createUUID();
    const createdAt = moment().valueOf();
    const newMessage = {
      _id: newMsgID,
      text: message.text || '',
      location: message.location
        ? [message.location.latitude, message.location.longitude]
        : [],
      messageType: message.messageType || '',
      channelID,
      createdAt: Number(message.createdAt) || createdAt,
      senderID: user.id,
      contentType: message.contentType || 'text',
      status: 'toBeSent',
      additionalInfo: message.additionalInfo ? message.additionalInfo : [],
      user: userToContactData,
      memberIds:
        channelItem.channelType === 'C' && !!replyingFor
          ? [replyingFor.user?.id]
          : [],
      system: message.system ? message.system : !!message.messageType,
      isChannel: true,
      repliedFor: replyingFor?._id || '',
      data: { ...message.data, channelType: channelItem.channelType } || {},
    };
    console.log('before broadcasting', newMessage);
    props.addChannelMessages({
      channelID: props.channelItem.id,
      messages: [newMessage],
      updateCount: false,
    });
    if (replyingFor) {
      resetReplyingFor();
    }
  };
  const onSend = (messages = []) => {
    console.log('msgs21313', messages);
    messages.map((message) =>
      formatAndStoreMessage(message, props.channelItem.id),
    );
  };
  const onChangeImageText = (text) => {
    setImageText(text);
  };
  //storeAndSendFiles
  const storeAndSendImages = (selectedFiles = []) => {
    console.log('store and send images', selectedFiles);
    selectedFiles = selectedFiles.length > 0 ? selectedFiles : selectedImages;
    // setIsModalVisible(false);
    let media = [];
    let messageID = createUUID();
    //selectedFiles
    selectedFiles.map((image, index) => {
      console.log('image path url', image);
      const lastIndex = image.path.lastIndexOf('.');
      const fileExt = image.path.substr(lastIndex + 1);
      let contentUrl = `${image.contentUrl}`;
      if (image.mime.startsWith('image')) {
        const imageIndex = mediaService.convertIntTo2DigitStr(index + 1);
        contentUrl = `${imageIndex}.${fileExt}`;
        console.log('imageIndex', imageIndex);
      }
      console.log('imageIndex contentUrl', contentUrl, image);
      const contentType =
        image.mime === 'application/pdf' ? 'document' : 'image';
      console.log('Chats', contentUrl);
      media.push({
        mediaID: createUUID(),
        contentUrl,
        localPath: `${image.path}`,
        storageStatus: 'P',
        mimeType: image.mime,
        contentType: contentType,
        isLoading: true,
        messageID,
        channelID: props.channelItem.id,
        size: image.size,
        channelType: props.channelItem.channelType,
      });
    });
    onSend([
      {
        _id: messageID,
        text: imageText ?? '',
        createdAt: moment().valueOf(),
        contentType:
          media[0].mimeType === 'application/pdf' ? 'document' : 'image',
        status: 'unseen',
        data: {
          items: media,
          channelType: props.channelItem.channelType,
        },
        messageType: '',
      },
    ]);
    onShowOverlay(false);
    setSelectedImages([]);
    setImageText('');
  };
  const storeAndSendWebImages = (selectedFiles = []) => {
    console.log('store and send web images', selectedImages);
    selectedFiles = selectedFiles.length > 0 ? selectedFiles : selectedImages;
    let media = [];
    let messageID = createUUID();
    selectedFiles.map((image, index) => {
      const lastIndex = image.contentUrl.lastIndexOf('.');
      const fileExt = image.contentUrl.substr(lastIndex + 1);
      let contentUrl = `${image.contentUrl.substr(0, lastIndex)}.${fileExt}`;
      if (image.mime.startsWith('image')) {
        const imageIndex = mediaService.convertIntTo2DigitStr(index + 1);
        contentUrl = `${imageIndex}.${fileExt}`;
        console.log('imageIndex', imageIndex);
      }
      console.log('imageIndex contentUrl', contentUrl, image);
      const contentType =
        image.mime === 'application/pdf' ? 'document' : 'image';
      // image.path is base64 image
      media.push({
        mediaID: createUUID(),
        contentUrl: contentUrl,
        localPath: `${image.path}`,
        storageStatus: 'P',
        mimeType: image.mime,
        contentType: contentType,
        isLoading: true,
        messageID,
        channelID: props.channelItem.id,
        channelType: props.channelItem.channelType,
        size: image.size,
      });
    });
    console.log('storeAndSendWebImages', media);
    if (media.length) {
      onSend([
        {
          _id: messageID,
          text: imageText ?? '',
          createdAt: moment().valueOf(),
          contentType:
            media[0].mimeType === 'application/pdf' ? 'document' : 'image',
          status: 'unseen',
          messageType: '',
          data: {
            items: media,
          },
        },
      ]);
      onShowOverlay(false);
      setSelectedImages([]);
      setImageText('');
    }
  };
  const onDeleteMessage = (msg) => {
    deleteChannelMessagesFromUI({
      channelID: channelItem.id,
      messagesMap: [msg],
      deleteForEveryone: true,
    });
    setIsModalVisible(false);
    setIsHovered(false);
  };
  const onForwardMessage = (msg) => {
    console.log('sel messages in forward', msg);
    const selectedMsgId = msg._id;
    if (!isWeb()) {
      linkTo(`/admin/channels/forward?messageID=${selectedMsgId}`);
      setIsModalVisible(false);
      setIsHovered(false);
    } else {
      let url = `/forward?messageID=${selectedMsgId}`;
      props.openForwardModal({
        param: 'rootModal',
        value: { visible: true, url },
      });
    }
  };

  const onShareToWhatsapp = (msg, mediaId = null) => {
    AnalyticsService.logEvent({
      category: 'Chat',
      action: 'chat_share_to_whatsapp_clicked',
    });
    console.log('sel messages in share', msg);
    const onShareSuccess = () => {
      console.log('onShareSuccess was called');
      AnalyticsService.logEvent({
        category: 'Chat',
        action: 'chat_share_to_whatsapp_success',
      });
      setIsModalVisible(false);
      setIsHovered(false);
    };

    const onShareFailure = () => {
      AnalyticsService.logEvent({
        category: 'Chat',
        action: 'chat_share_to_whatsapp_failure',
      });
      setIsModalVisible(false);
      setIsHovered(false);
    };
    if (msg?.contentType === 'text') {
      DocumentDownloader.shareTextMessages(
        msg.text,
        onShareSuccess,
        onShareFailure,
      );
    } else {
      mediaId = msg?.data?.items[0] ?? mediaId;
      if (mediaId) {
        const mediaItem = mediaOperations.getMediaItemById(mediaId);
        const onSuccess = (url) => {
          DocumentDownloader.downloadAndShareFile(
            {
              linkSource: url,
              fileName: `${mediaItem.messageID}_${mediaItem.contentUrl}`,
              mime: mediaItem.mimeType,
            },
            onShareSuccess,
            onShareFailure,
          );
        };
        const onError = (err) => {
          console.log('Error signing url', err);
        };
        mediaService.downloadMediaWeb(mediaItem, onSuccess, onError);
      } else {
        console.log("Couldn't download file");
      }
    }
  };

  const pickImage = async () => {
    console.log('in pick image', 1);
    let result = await DocumentPickerWeb.getDocumentAsync({
      type: 'image/*,.pdf',
      multiple: true,
    });
    console.log('pick image result', result);
    if (result.type === 'success') {
      const { output } = result;
      // setIsModalImage(true);
      console.log('pick image result 1', output);
      let media = [];
      for (let index = 0; index < output.length; index++) {
        // output.forEach(async (file) => {
        const file = output[index];
        console.log('pick image result 2', file);
        let data = {
          path: file.uri,
          // path: file.uri,
          mime: file.file.type,
          contentUrl: file.file.name,
          size: file.file.size,
        };
        if (file.file.type.startsWith('image')) {
          const resizedPics = await ResizeImages([file]);
          console.log('resizedPics', resizedPics);
          data = {
            path: resizedPics[0].path,
            // path: file.uri,
            mime: file.file.type,
            contentUrl: file.file.name,
          };
        }
        console.log('pick data', data);
        media.push(data);
      }
      let array = [...selectedImages, ...media];
      console.log('pick data 1', array);
      setSelectedImages(array);
      if (array[0].mime === 'application/pdf') {
        console.log('inside application', array, selectedImages);
        // storeAndSendWebImages(array);
        onShowPreviewDocuments(true);
        onShowOverlay(false);
      } else {
        onShowOverlay(true);
      }
    }
  };
  const renderChatFooter = () => {
    return <ChatFooter {...props}></ChatFooter>;
  };
  const renderMessage = (props) => {
    return (
      <View>
        <ChatMessage
          {...props}
          onDeleteMessage={onDeleteMessage}
          onForwardMessage={onForwardMessage}
          setIsModalVisible={setIsModalVisible}
          setPreviewImages={setPreviewImages}
          isHovered={isHovered}
          selectedMsgId={selectedMsgId}
          setIsHovered={setIsHovered}
          handleSelectedMessage={handleSelectedMessage}
          handleReply={handleReply}
          modeType={modeType}
          user={user}
          onShowPreviewImage={onShowPreviewImage}
          channelItem={channelItem}
          selectedMessage={selectedMessage}
          threadsData={threadsData}
          renderReply={channelItem?.channelType !== 'C'}
        />
        <Text></Text>
      </View>
    );
  };

  const pickDocumentsForMobile = async () => {
    const result = await DocumentPickerMobile.getDocumentAsync();
    if (result) {
      let media = [
        {
          path: result.path,
          mime: result.mime,
          contentUrl: result.contentUrl,
          size: result.size,
        },
      ];
      onShowPreviewDocuments(true);
      setSelectedImages(media);
    }
  };
  const renderInputToolbar = () => {
    const channelTypeCheck = ['C', 'T', 'P', 'TH'];
    if (
      (channelItem?.appId !== 'ORDAPP01' &&
        channelItem?.appId !== 'CLMAPP01') ||
      channelTypeCheck.includes(channelItem?.channelType)
    ) {
      return (
        <CustomInputToolbar
          {...props}
          navigation={navigation}
          user={user}
          replyingFor={replyingFor}
          pickImagesFromGallery={pickImage}
          onOpenActionSheet={() => setIsActionSheet(true)}
          renderSend={true}
          storeAndSend={onSend}
          channelItem={channelItem}
          hideInput={hideInput}
        />
      );
    } else {
      return null;
    }
  };
  const renderLoadEarlier = () => {
    if (channelItem.channelType === 'TH') {
      return <ThreadAvtar {...props} />;
    } else {
      return <LoadEarlier {...props} />;
    }
  };

  const downloadFile = (mediaID) => {
    console.log('download', mediaID);
    let mediaItem = mediaOperations.getMediaItemById(mediaID);
    if (isWeb()) {
      DocumentDownloader.downloadFile(
        mediaItem.localPath,
        `${mediaItem.messageID}_${mediaItem.contentUrl}`,
        mediaItem.mimeType,
      );
    } else {
      const onSuccess = (url) => {
        DocumentDownloader.downloadFile(
          url,
          `${mediaItem.messageID}_${mediaItem.contentUrl}`,
          mediaItem.mimeType,
        );
      };
      const onError = () => {};
      mediaService.downloadMediaWeb(mediaItem, onSuccess, onError);
    }
  };
  const handleDeleteImage = (image) => {
    let images = selectedImages.filter((item) => {
      return item !== image;
    });
    setSelectedImages(images);
  };
  const renderScrollToBottomComponent = () => {
    return <AntDesign name="arrowdown" size={24} color="black" />;
  };

  const messageActionButtons = [
    viewThread && { title: 'Reply Message', type: 'reply' },
    { title: 'Forward Message', type: 'forward' },
    ...(!isWeb() &&
    (selectedMessage.contentType === 'text' ||
      selectedMessage.data?.items?.length < 2)
      ? [
          {
            title: 'Share',
            type: 'share',
          },
        ]
      : []),
    ,
    validateDelete && { title: 'Delete Message', type: 'delete' },
    { title: 'Cancel', type: 'cancel' },
  ];

  console.log('isModalImage', isModalImage);
  return (
    <View
      className="tooltipBoundary"
      style={{
        flex: 1,
      }}>
      <GiftedChat
        messages={messages}
        renderMessage={renderMessage}
        renderAvatar={null}
        onSend={onSend}
        user={{
          _id: user.id, // sent messages should have same user.id
        }}
        renderChatFooter={
          channelItem?.appId !== 'ORDAPP01' &&
          channelItem?.appId !== 'CLMAPP01' &&
          renderChatFooter
        }
        renderChatEmpty={() => <View style={{ height: 50 }} />}
        renderInputToolbar={renderInputToolbar}
        extraData={{
          user,
          replyingFor,
          _id: user.id,
        }}
        renderLoadEarlier={renderLoadEarlier}
        loadEarlier={true}
        scrollToBottom={isWeb()}
        scrollToBottomStyle={
          isWeb()
            ? {
                opacity: 0.9,
                elevation: 1,
                position: 'absolute',
                right: 10,
                bottom: 26,
                zIndex: 999,
                height: 40,
                width: 40,
                borderRadius: 20,
                backgroundColor: '#fff',
                alignItems: 'center',
                justifyContent: 'center',
                shadowColor: '#000',
                shadowOpacity: 0.5,
                shadowOffset: { width: 0, height: 0 },
                shadowRadius: 1,
              }
            : ''
        }
        scrollToBottomComponent={isWeb() ? renderScrollToBottomComponent : ''}
      />
      {isModalImage && (
        <View
          style={{
            position: 'absolute',
            bottom: 0,
            flex: 1,
            left: 0,
            right: 0,
          }}>
          <ImageModal
            images={selectedImages}
            storeAndSendImages={storeAndSendImages}
            storeAndSendWebImages={storeAndSendWebImages}
            onChangeImageText={onChangeImageText}
            imageText={imageText}
            avatar={channelItem?.avatar}
            title={channelItem?.channelName ?? 'unknown'}
            membersCount={channelItem?.membersCount ?? 0}
            accessType={channelItem?.accessType}
            onCloseModal={() => {
              setSelectedImages([]);
              onShowOverlay(false);
            }}
            onAddmoreImages={() => {
              if (isWeb()) {
                pickImage();
              } else {
                // ImagePicker.openPicker({
                //   multiple: true,
                //   mediaType: 'photo',
                // }).then(async (images) => {
                //   const resizedPics = await ResizeImages(images);
                //   let array = [...selectedImages, ...resizedPics];
                //   setSelectedImages(array);
                // });
              }
            }}
            handleDeleteImage={handleDeleteImage}
          />
        </View>
      )}
      {isPreviewImageModalActive && (
        <View
          style={{
            position: 'absolute',
            top: 0,
            flex: 1,
            left: 0,
            right: 0,
          }}>
          <PreviewImageOverlay
            mediaIDs={previewImages}
            avatar={channelItem?.avatar}
            title={channelItem?.channelName ?? 'unknown'}
            membersCount={channelItem?.membersCount ?? 0}
            accessType={channelItem?.accessType}
            onCloseModal={() => onShowPreviewImage(false)}
            // onForward={() => {}}
            onDownload={downloadFile}
            onShareToWhatsapp={(mediaId) => onShareToWhatsapp(null, mediaId)}
          />
        </View>
      )}
      {isActionSheet && (
        <MobileActionModal
          isModalVisible={isActionSheet}
          onPressGallery={() => {
            setIsActionSheet(false);
            // ImagePicker.openPicker({
            //   multiple: true,
            //   mediaType: 'photo',
            // }).then(async (images) => {
            //   const resizedPics = await ResizeImages(images);
            //   setSelectedImages(resizedPics);
            //   onShowOverlay(true);
            // });
          }}
          onPressCamera={() => {
            setIsActionSheet(false);
            // ImagePicker.openCamera({
            //   useFrontCamera: true,
            // })
            //   .then(async (image) => {
            //     const resizedPics = await ResizeImages(image);
            //     setSelectedImages(resizedPics);
            //     onShowOverlay(true);
            //   })
            //   .catch((e) => console.log(e));
          }}
          onModalClose={() => setIsActionSheet(false)}
          onPressDocument={() => {
            setIsActionSheet(false);
            pickDocumentsForMobile();
          }}
          actionButton={[
            { title: 'Camera', type: 'camera' },
            { title: 'Gallery', type: 'gallery' },
            { title: 'Document', type: 'document' },
            { title: 'Cancel', type: 'cancel' },
          ]}
        />
      )}
      {isModalVisible && (
        <MobileActionModal
          isModalVisible={isModalVisible}
          onModalClose={() => setIsModalVisible(false)}
          onDeleteMessage={() => onDeleteMessage(selectedMessage)}
          onForwardMessage={() => onForwardMessage(selectedMessage)}
          handleReply={() => {
            setIsModalVisible(false);
            handleReply(selectedMessage);
          }}
          onShareToWhatsapp={() => onShareToWhatsapp(selectedMessage)}
          actionButton={messageActionButtons}
        />
      )}
      {isPreviewDocuments && (
        <DocumentPreview
          images={selectedImages}
          isPreviewDocuments={isPreviewDocuments}
          storeAndSendImages={storeAndSendImages}
          storeAndSendWebImages={storeAndSendWebImages}
          onCloseModal={() => {
            setSelectedImages([]);
            onShowPreviewDocuments(false);
          }}
          onSuccessModal={() => {
            onShowPreviewDocuments(false);
            if (!isWeb()) {
              storeAndSendImages();
            } else {
              storeAndSendWebImages();
            }
          }}
          title={channelItem?.channelName ?? 'unknown'}
        />
      )}
    </View>
  );
};
const styles = EStyleSheet.create({
  headerText: {
    fontSize: 14,
    margin: 10,
  },
  menuContent: {
    color: '#000',
    padding: 2,
    fontSize: 14,
  },
  footerInputStyle: {
    marginTop: isWeb() ? '30rem' : 30,
  },
  footerLeftLine: {
    // height: 65,
    // width: 5,
    // backgroundColor: '#3683c1',
  },
  closeIcon: {
    paddingTop: Platform.select({
      android: '15rem',
      web: '5rem',
    }),
  },
  time: {
    fontSize: Platform.select({
      ios: '12rem',
      android: '12rem',
      web: '10rem',
    }),
    alignItems: 'center',
    justifyContent: 'center',
    color: '#9295a5',
    fontFamily: Platform.select({
      ios: 'FiraSans-Regular',
      android: 'FiraSans-Regular',
      web: 'Fira Sans, sans-serif',
    }),
    letterSpacing: '1.2rem',
  },
  editIcon: {
    marginRight: '10rem',
  },
});
export default Conversation;
