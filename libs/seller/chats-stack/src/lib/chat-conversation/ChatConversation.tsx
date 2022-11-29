import React, { useState } from 'react';
import { View, Platform, Text, InteractionManager } from 'react-native';
import moment from 'moment';
import { GiftedChat } from 'react-native-gifted-chat';
import EStyleSheet from 'react-native-extended-stylesheet';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';
import ImagePicker from 'react-native-image-crop-picker';

import { v4 as uuidv4 } from 'uuid';
import {
  InputToolbar,
  ChatFooter,
  ThreadAvtar,
  ChatMessage,
  LoadEarlier,
  DocumentPreview,
  MobileActionModal,
  ImageModal,
  PreviewImageOverlay,
} from '../../lib';
import { useTheme } from 'react-native-paper';
import { useLinkTo } from '@react-navigation/native';
import { getMediaItemById, store } from '@zonofi/seller-rtk-store';
import {
  filePickerWeb,
  AnalyticsService,
  filePickerNative,
  usePubNubService,
} from '@zonofi/seller-utilities';
import {
  // documentDownloaderWeb,
  ResizeImages,
  isWeb,
} from '@zonofi/shared';
import { ForwardChatBottomSheetModal } from '../../lib';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

export const Conversation = (props) => {
  const theme = useTheme();
  const linkTo = useLinkTo();
  const { addChannelMessages, deleteChannelMessages } = usePubNubService();
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const presentModal = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);

  //@ts-ignore
  const { colors, fonts, fontSize } = theme;
  console.log('props in chat', store?.getState()?.mediaData.entities);
  const {
    messages,
    user,
    navigation,
    channelItem,
    handleSelectedMessage,
    selectedMessage,
    handleReply,
    replyingFor,
    resetReplyingFor,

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

  // React.useEffect(() => {
  //   InteractionManager.runAfterInteractions(() => {
  //     if (!_.isEmpty(channelItem)) {
  //       getHistoryMessages(channelItem);
  //     }
  //   });
  // }, [channelItem]);

  const [isHovered, setIsHovered] = useState(false);
  const [selectedMsgId, setSelectedMsgId] = useState('');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedImages, setSelectedImages] = useState([]);
  const [imageText, setImageText] = useState('');
  const [previewImages, setPreviewImages] = useState([]);
  const [isActionSheet, setIsActionSheet] = useState(false);

  let viewThread;
  const validateDelete =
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
    //@ts-ignore
    const newMsgID = message._id || uuidv4();
    const createdAt = moment().valueOf();
    const newMessage = {
      _id: newMsgID,
      //@ts-ignore
      text: message.text || '',
      //@ts-ignore
      location: message.location
        ? //@ts-ignore
          [message.location.latitude, message.location.longitude]
        : [],
      //@ts-ignore
      messageType: message.messageType || '',
      channelID,
      //@ts-ignore
      createdAt: Number(message.createdAt) || createdAt,
      senderID: user.id,
      //@ts-ignore
      contentType: message.contentType || 'text',
      status: 'toBeSent',
      //@ts-ignore
      additionalInfo: message.additionalInfo ? message.additionalInfo : [],
      user: userToContactData,
      memberIds:
        channelItem.channelType === 'C' && !!replyingFor
          ? [replyingFor.user?.id]
          : [],
      //@ts-ignore
      system: message.system ? message.system : !!message.messageType,
      isChannel: true,
      repliedFor: replyingFor?._id || '',
      //@ts-ignore
      data: { ...message.data, channelType: channelItem.channelType } || {},
    };
    console.log('before broadcasting', newMessage);
    addChannelMessages({
      channelID: props.channelItem.id,
      messages: [newMessage],
      updateCount: false,
      userId: user.id,
    });
    if (replyingFor) {
      resetReplyingFor();
    }
  };
  const onSend = (messages = []) => {
    console.log('msgs21313', messages);
    messages.map((message) =>
      formatAndStoreMessage(message, props.channelItem.id)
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
    const media = [];
    const messageID = uuidv4();
    //selectedFiles
    selectedFiles.map((image, index) => {
      console.log('image path url', image);
      const lastIndex = image.path.lastIndexOf('.');
      const fileExt = image.path.substr(lastIndex + 1);
      let contentUrl = `${image.contentUrl}`;
      if (image.mime.startsWith('image')) {
        //TO-DO
        // const imageIndex = mediaService.convertIntTo2DigitStr(index + 1);
        const imageIndex = 1;
        contentUrl = `${imageIndex}.${fileExt}`;
        console.log('imageIndex', imageIndex);
      }
      console.log('imageIndex contentUrl', contentUrl, image);
      const contentType =
        image.mime === 'application/pdf' ? 'document' : 'image';
      console.log('Chats', contentUrl);
      media.push({
        mediaID: uuidv4(),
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
    const media = [];
    const messageID = uuidv4();
    selectedFiles.map((image, index) => {
      const lastIndex =
        image?.contentUrl?.lastIndexOf('.') || image?.path?.lastIndexOf('.');
      const fileExt =
        image?.contentUrl?.substr(lastIndex + 1) ||
        image?.path?.substr(lastIndex + 1);
      let contentUrl = `${
        image?.contentUrl?.substr(0, lastIndex) ||
        image?.path?.substr(0, lastIndex)
      }.${fileExt}`;
      if (image?.mime?.startsWith('image')) {
        //TO-DO
        // const imageIndex = mediaService.convertIntTo2DigitStr(index + 1);
        const imageIndex = 1;
        contentUrl = `${imageIndex}.${fileExt}`;
        console.log('imageIndex', imageIndex);
      }
      console.log('imageIndex contentUrl', contentUrl, image);
      const contentType =
        image.mime === 'application/pdf' ? 'document' : 'image';
      // image.path is base64 image
      media.push({
        mediaID: uuidv4(),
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
    deleteChannelMessages({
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
      // linkTo(`/admin/channels/forward?messageID=${selectedMsgId}`);
      presentModal();
      setIsModalVisible(false);
      setIsHovered(false);
    } else {
      const url = `/forward?messageID=${selectedMsgId}`;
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
      // DocumentDownloader.shareTextMessages(
      //   msg.text,
      //   onShareSuccess,
      //   onShareFailure
      // );
    } else {
      mediaId = msg?.data?.items[0] ?? mediaId;
      if (mediaId) {
        const mediaItem = getMediaItemById(mediaId);
        const onSuccess = (url) => {
          //  downloadAndShareFile(
          //     {
          //       linkSource: url,
          //       fileName: `${mediaItem.messageID}_${mediaItem.contentUrl}`,
          //       mime: mediaItem.mimeType,
          //     },
          //     onShareSuccess,
          //     onShareFailure
          //   );
        };
        const onError = (err) => {
          console.log('Error signing url', err);
        };
        //TO-DO
        // mediaService.downloadMediaWeb(mediaItem, onSuccess, onError);
      } else {
        console.log("Couldn't download file");
      }
    }
  };

  const pickImage = async () => {
    console.log('in pick image', 1);
    const { getDocumentAsync } = filePickerWeb();
    const result = await getDocumentAsync({
      type: 'image/*,.pdf',
      multiple: true,
    });
    if (result.type === 'success') {
      const { output } = result;
      const media = [];
      for (let index = 0; index < output.length; index++) {
        const file = output[index];
        let data = {
          path: file.uri,
          mime: file.file.type,
          contentUrl: file.file.name,
          size: file.file.size,
        };
        if (file.file.type.startsWith('image')) {
          const resizedPics = await ResizeImages([file]);
          //@ts-ignore
          data = {
            path: resizedPics[0].path,
            mime: file.file.type,
            contentUrl: file.file.name,
          };
        }
        media.push(data);
      }
      const array = [...selectedImages, ...media];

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
    try {
      const { getDocumentAsync } = filePickerNative();
      const result = await getDocumentAsync();
      if (result) {
        onShowPreviewDocuments(true);
        setSelectedImages(result);
      }
    } catch (ex) {
      console.log(ex);
    }
  };
  const renderInputToolbar = () => {
    const channelTypeCheck = ['C', 'T', 'P', 'TH'];
    if (
      channelItem?.appId !== 'ORDAPP01' &&
      channelItem?.appId !== 'CLMAPP01'
      //   ||
      // channelTypeCheck.includes(channelItem?.channelType)
    ) {
      return (
        <InputToolbar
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
      return (
        <LoadEarlier
          channel={channelItem}
          isLoading={false}
          loadEarlierMessages={() => {}}
          showLoadEalier={false}
        />
      );
    }
  };

  const downloadFile = (mediaID) => {
    console.log('download', mediaID);
    const { downloadFile } = documentDownloaderWeb();
    const mediaItem = getMediaItemById(mediaID);
    if (isWeb()) {
      downloadFile(
        mediaItem.localPath,
        `${mediaItem.messageID}_${mediaItem.contentUrl}`
        // mediaItem.mimeType
      );
    } else {
      const onSuccess = (url) => {
        downloadFile(
          url,
          `${mediaItem.messageID}_${mediaItem.contentUrl}`
          // mediaItem.mimeType
        );
      };
      const onError = () => {};
      //TO-DO
      // mediaService.downloadMediaWeb(mediaItem, onSuccess, onError);
    }
  };
  const handleDeleteImage = (image) => {
    const images = selectedImages.filter((item) => {
      return item !== image;
    });
    setSelectedImages(images);
  };
  const renderScrollToBottomComponent = () => {
    return <Icon type="antdesign" name="arrowdown" size={24} color="black" />;
  };

  // eslint-disable-next-line no-sparse-arrays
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

  return (
    <View
      //@ts-ignore
      className="tooltipBoundary"
      style={{
        flex: 1,
      }}
    >
      <GiftedChat
        messages={
          messages?.length > 0
            ? messages.filter((m) => m.storageStatus !== 'DEL2')
            : []
        }
        renderMessage={(props) => {
          return renderMessage(props);
        }}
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
        // renderChatEmpty={() => <View style={{ height: 50 }} />}
        renderInputToolbar={renderInputToolbar}
        extraData={{
          user,
          replyingFor,
          _id: user.id,
        }}
        renderLoadEarlier={renderLoadEarlier}
        loadEarlier={true}
        scrollToBottom={true}
        scrollToBottomStyle={
          isWeb() && {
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
        }
        scrollToBottomComponent={isWeb() && renderScrollToBottomComponent}
      />
      {isModalImage && (
        <View
          style={{
            position: 'absolute',
            bottom: 0,
            flex: 1,
            left: 0,
            right: 0,
          }}
        >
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
                ImagePicker.openPicker({
                  multiple: true,
                  mediaType: 'photo',
                }).then(async (images) => {
                  const resizedPics: any = await ResizeImages(images);
                  const array = [...selectedImages, ...resizedPics];
                  setSelectedImages(array);
                });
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
          }}
        >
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
            ImagePicker.openPicker({
              multiple: true,
              mediaType: 'photo',
            })
              .then(async (images) => {
                try {
                  const resizedPics: any = await ResizeImages(images);
                  setSelectedImages(resizedPics);
                  onShowOverlay(true);
                } catch (ex) {
                  console.log(ex);
                }
              })
              .catch((ex) => {
                console.log(ex);
              });
          }}
          onPressCamera={() => {
            setIsActionSheet(false);
            ImagePicker.openCamera({
              useFrontCamera: true,
            })
              .then(async (image) => {
                const resizedPics: any = await ResizeImages(image);
                setSelectedImages(resizedPics);
                onShowOverlay(true);
              })
              .catch((e) => console.log(e));
          }}
          onModalClose={() => setIsActionSheet(false)}
          onPressDocument={async () => {
            setIsActionSheet(false);
            await pickDocumentsForMobile();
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
      <ForwardChatBottomSheetModal
        ref={bottomSheetModalRef}
        selectedMessage={selectedMessage}
        navigate={() => {}}
      />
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
