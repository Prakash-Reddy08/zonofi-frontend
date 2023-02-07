import React, { useState } from 'react';
import {
  View,
  Platform,
  Text,
  InteractionManager,
  ActivityIndicator,
} from 'react-native';
import moment from 'moment';
import { GiftedChat, MessageProps, IMessage } from 'react-native-gifted-chat';
import EStyleSheet from 'react-native-extended-stylesheet';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';
// import ImagePicker from 'react-native-image-crop-picker';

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

import {
  getMediaItemById,
  getMessageById,
  Media,
  Message,
  UserData,
  MessageContentType,
  useAppSelector,
  getMessagesByFilteringChannelId,
} from '@zonofi/seller-rtk-store';
import {
  filePickerWeb,
  AnalyticsService,
  filePickerNative,
  usePubNubService,
  getSignedUrl,
} from '@zonofi/seller-utilities';
import {
  // documentDownloaderWeb,
  ResizeImages,
  isWeb,
  shareFile,
} from '@zonofi/shared';
import { ForwardChatBottomSheetModal } from '../../lib';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

export const Conversation = (props) => {
  const { addChannelMessages, deleteChannelMessages, getHistoryMessages } =
    usePubNubService();
  const MESSAGE_COUNT = 20;
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const presentModal = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);
  const handleCloseModal = React.useCallback(() => {
    bottomSheetModalRef.current?.close();
  }, []);
  const [lastMsgFetchedTimeToken, setLastMsgFetchedTimeToken] = useState({});
  const [showLoadEarlier, setShowLoadEarlier] = useState({});
  const [selectedMessage, setSelectedMessage] = useState<Message>();
  const [hideInput, setHideInput] = useState(false);

  const {
    user,
    navigation,
    channelItem,
    handleReply,
    replyingFor,
    resetReplyingFor,
    onShowOverlay,
    isModalImage,
    onShowPreviewImage,
    isPreviewImageModalActive,
    onShowPreviewDocuments,
    isPreviewDocuments,
    modeType,
    threadsData,
    setForwardModal,
  } = props;

  const messages = useAppSelector((state) => {
    return getMessagesByFilteringChannelId(state, channelItem?.id);
  });

  const [isLoadingEarlier, setIsLoadingEarlier] = useState({});

  React.useEffect(() => {

    InteractionManager.runAfterInteractions(() => {
      if (!_.isEmpty(channelItem)) {
        setIsLoadingEarlier({ ...isLoadingEarlier, [channelItem?.id]: false });
        getHistoryMessagesFromPubNub();
      }
    });
    if (channelItem?.accessType === 'ALL') {
      setHideInput(false);
    } else {
      channelItem &&
        channelItem.members &&
        channelItem.members.map((el) => {
          if (user.id === el.user.id) {
            if (el.isRemoved === true || el.hasLeft === true) {
              setHideInput(true);
            } else {
              setHideInput(false);
            }
          }
        });
    }


  }, [channelItem?.id]);

  const updateHistoryStates = async (response) => {
    setIsLoadingEarlier({ ...isLoadingEarlier, [channelItem?.id]: false });
    if (response && !_.isEmpty(response.channels)) {
      const messagesList = response.channels[channelItem?.id];
      let lastMsgTimeToken = lastMsgFetchedTimeToken;
      for (let i = 0; i < messagesList.length; i++) {
        const timeToken = messagesList[i].timetoken;
        const pMessage = { ...messagesList[i].message };
        if (pMessage) {
          if (!lastMsgTimeToken || timeToken < lastMsgTimeToken) {
            lastMsgTimeToken = timeToken;
          }
        }
      }

      setLastMsgFetchedTimeToken({
        ...lastMsgFetchedTimeToken,
        [channelItem?.id]: lastMsgTimeToken,
      });

      setShowLoadEarlier({
        ...showLoadEarlier,
        [channelItem?.id]: messagesList.length < MESSAGE_COUNT,
      });


    }

  };

  const getHistoryMessagesFromPubNub = async () => {
    setIsLoadingEarlier({ ...isLoadingEarlier, [channelItem?.id]: true });

    const channelDetails = channelItem;
    let subscriptionDate;
    let unSubscriptionDate;

    channelDetails &&
      channelDetails.members &&
      channelDetails.members.map((el) => {
        if (el?.user?.id === user?.id) {
          subscriptionDate =
            el.subscriptionDate && Date.parse(el?.subscriptionDate);
          unSubscriptionDate =
            el.unSubscriptionDate && Date.parse(el?.unSubscriptionDate);
        }
      });

    const payload: any = {
      channels: [channelItem?.id],
      count: MESSAGE_COUNT,
    };
    if (!lastMsgFetchedTimeToken[channelItem?.id] && unSubscriptionDate) {
      payload.start = unSubscriptionDate;
    }
    // to set a end.
    if (subscriptionDate) {
      payload.end = subscriptionDate;
    }
    if (lastMsgFetchedTimeToken[channelItem?.id] > subscriptionDate) {
      payload.start = lastMsgFetchedTimeToken[channelItem?.id];
    }
    if (user) {
      await getHistoryMessages(channelItem, payload, updateHistoryStates);
    }
  };

  const [isHovered, setIsHovered] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedImages, setSelectedImages] = useState([]);
  const [imageText, setImageText] = useState('');
  const [previewImages, setPreviewImages] = useState([]);
  const [isActionSheet, setIsActionSheet] = useState(false);



  const formatAndStoreMessage = (message: Message, channelID: string) => {
    const userData = user;
    const userToContactData: UserData = {
      fName: userData.firstName,
      lName: userData.lastName,
      email: userData.email,

      avatar: userData.avatar,
      mbl: userData.mobile,
    };
    const newMsgID = message._id || uuidv4();
    const createdAt = moment().valueOf();
    const newMessage: Message = {
      _id: newMsgID,
      text: message.text || '',
      type: message.type || MessageContentType.TEXT,
      cId: channelID,
      cAt: Number(message.cAt) || createdAt,
      sId: user.id,
      status: 'toBeSent',
      user: userToContactData,
      rFor: replyingFor?._id || '',
      chnType: channelItem?.channelType,
      sSts: '',
      _v: 2,
    };
    if (message?.media) {
      newMessage.media = message?.media;
    }
    addChannelMessages({
      channelID: channelItem?.id,
      messages: [newMessage],
      updateCount: false,
      userId: user.id,
    });
    if (replyingFor) {
      resetReplyingFor();
    }
  };
  const handleSelectedMessage = (msg) => {
    setSelectedMessage(msg);
  };
  const onSend = (messages: Message[] = []) => {
    messages.map((message) =>
      formatAndStoreMessage(message, props?.channelItem?.id)
    );
  };
  const onChangeImageText = (text) => {
    setImageText(text);
  };
  const convertIntTo2DigitStr = (num) => {
    const strNumber = `${num}`;
    const pad = '00';
    const finalStringNum =
      pad.substring(0, pad.length - strNumber.length) + strNumber;
    return finalStringNum;
  };
  //storeAndSendFiles

  const storeAndSendImages = (selectedFiles = []) => {
    selectedFiles = selectedFiles.length > 0 ? selectedFiles : selectedImages;
    const media: Media[] = [];
    const messageID = uuidv4();
    selectedFiles.map((image, index) => {
      const lastIndex =
        image?.contentUrl?.lastIndexOf('.') || image?.path?.lastIndexOf('.');
      const fileExt =
        image?.contentUrl?.substr(lastIndex + 1) ||
        image?.path?.substr(lastIndex + 1);
      let contentUrl = `${image?.contentUrl?.substr(0, lastIndex) ||
        image?.path?.substr(0, lastIndex)
        }.${fileExt}`;
      if (image?.mime?.startsWith('image')) {
        const imageIndex = convertIntTo2DigitStr(index + 1);
        contentUrl = `${imageIndex}.${fileExt}`;
        console.log('imageIndex', imageIndex);
      }
      console.log('imageIndex contentUrl', contentUrl, image);
      const contentType =
        image.mime === 'application/pdf' ? 'document' : 'image';
      media.push({
        _id: uuidv4(),
        cUrl: contentUrl,
        path: `${image.path}`,
        sSts: 'P',
        mime: image.mime,
        cntType: contentType,
        isL: true,
        size: image.size,
        name: contentUrl,
        dstn: 'channels',
        cId: channelItem?.id,
      });
    });
    if (media.length) {
      onSend([
        {
          _id: messageID,
          text: imageText ?? '',
          cAt: moment().valueOf(),
          type:
            media[0].mime === 'application/pdf'
              ? MessageContentType.DOCUMENT
              : MessageContentType.IMAGE,
          status: 'unseen',
          media: media,
          chnType: channelItem?.channelType,
          cId: channelItem?.id,
          sId: user.id,
          _v: 2,
        },
      ]);
      onShowOverlay(false);
      setSelectedImages([]);
      setImageText('');
    }
  };
  const onDeleteMessage = (msg) => {
    deleteChannelMessages({
      channelID: channelItem?.id,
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
      setForwardModal({
        state: true,
        selectedMsgId: selectedMsgId,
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
            path: resizedPics[0].path ?? resizedPics[0].uri,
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


  const renderMessage = (props: MessageProps<IMessage>) => {
    return (
      <View>
        <ChatMessage
          {...props}
          onDeleteMessage={onDeleteMessage}
          onForwardMessage={onForwardMessage}
          setIsModalVisible={setIsModalVisible}
          setPreviewImages={setPreviewImages}
          isHovered={isHovered}
          selectedMsgId={selectedMessage?._id}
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
      (channelItem?.appId !== 'ORDAPP01' &&
        channelItem?.appId !== 'CLMAPP01') ||
      channelTypeCheck.includes(channelItem?.channelType)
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
    if (channelItem?.channelType === 'TH') {
      return <ThreadAvtar {...props} />;
    } else {
      return (
        <LoadEarlier
          channel={channelItem}
          isLoading={isLoadingEarlier[channelItem?.id]}
          loadEarlierMessages={getHistoryMessagesFromPubNub}
          showLoadEalier={showLoadEarlier[channelItem?.id]}
        />
      );
    }
  };

  const downloadFile = async (mediaID, messageID) => {
    const message = getMessageById(messageID);
    const mediaItem = message.media.find((x) => x._id === mediaID);
    const fileUrl = await getSignedUrl(mediaItem, channelItem?.id, messageID);
    shareFile(
      mediaItem.name,
      fileUrl,
      user.token,
      undefined,
      true,
      mediaItem.mime,
      true
    );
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
    // viewThread && { title: 'Reply Message', type: 'reply' },
    { title: 'Forward Message', type: 'forward' },
    ...(!isWeb() &&
      (selectedMessage?.type === 'text' ||
        selectedMessage?.media?.length < 2)
      ? [
        {
          title: 'Share',
          type: 'share',
        },
      ]
      : []),
    ,
    selectedMessage?.user?.mbl === user?.mobile && { title: 'Delete Message', type: 'delete' },
    { title: 'Cancel', type: 'cancel' },
  ];

  return !isLoadingEarlier[channelItem?.id] ? (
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
            ? messages.filter((m) => m !== undefined && m?.sSts !== 'DEL2')
            : []
        }
        renderMessage={(props) => {
          return renderMessage(props);
        }}
        renderAvatar={null}
        //TO-DO
        //@ts-ignore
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
            media={previewImages}
            images={selectedImages}
            storeAndSendImages={storeAndSendImages}
            storeAndSendWebImages={storeAndSendImages}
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
                const ImagePicker =
                  require('react-native-image-crop-picker').default;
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
            media={previewImages}
            selectedMsgId={selectedMessage?._id}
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
            const ImagePicker =
              require('react-native-image-crop-picker').default;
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

            const ImagePicker =
              require('react-native-image-crop-picker').default;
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
      {isModalVisible && !hideInput && (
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
          storeAndSendWebImages={storeAndSendImages}
          onCloseModal={() => {
            setSelectedImages([]);
            onShowPreviewDocuments(false);
          }}
          onSuccessModal={() => {
            onShowPreviewDocuments(false);
            storeAndSendImages();
          }}
          title={channelItem?.channelName ?? 'unknown'}
        />
      )}
      {!isWeb() && (
        <ForwardChatBottomSheetModal
          ref={bottomSheetModalRef}
          selectedMessage={selectedMessage}
          navigate={() => { }}
          handleCloseModal={handleCloseModal}
        />
      )}
    </View>
  ) : (
    <View
      style={[
        {
          alignItems: 'center',
          justifyContent: 'center',
          borderColor: '#9295a5',
          flex: 1,
        },
      ]}
    >
      <ActivityIndicator size={50} color="#9295A5" />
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
