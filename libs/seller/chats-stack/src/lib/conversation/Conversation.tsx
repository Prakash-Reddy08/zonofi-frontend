import React from 'react';
import {
  createUUID,
  isWeb,
  DocumentDownloader,
  ResizeImages,
  DocumentPickerMobile,
  mediaService,
  AnalyticsService,
  envConfig,
  DocumentPickerWeb,
} from '@zonofi/shared';
import { GiftedChat } from 'react-native-gifted-chat';
import { View, Text } from 'react-native';

/* eslint-disable-next-line */
export interface ConversationProps {}

export const Conversation: React.FC<ConversationProps> = () => {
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

  const [isHovered, setIsHovered] = React.useState(false);
  // const [selectedMsgId, setSelectedMsgId] = React.useState('');
  // const [isModalVisible, setIsModalVisible] = React.useState(false);
  const [selectedImages, setSelectedImages] = React.useState([]);
  const [imageText, setImageText] = React.useState('');
  // const [previewImages, setPreviewImages] = React.useState([]);
  // const [isActionSheet, setIsActionSheet] = React.useState(false);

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
    //@ts-ignore
    const newMsgID = message._id || createUUID();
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
        onShareFailure
      );
    } else {
      mediaId = msg?.data?.items[0] ?? mediaId;
      if (mediaId) {
        //@ts-ignore
        const mediaItem = mediaOperations.getMediaItemById(mediaId);
        const onSuccess = (url) => {
          DocumentDownloader.downloadAndShareFile(
            {
              linkSource: url,
              fileName: `${mediaItem.messageID}_${mediaItem.contentUrl}`,
              mime: mediaItem.mimeType,
            },
            onShareSuccess,
            onShareFailure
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
          //@ts-ignore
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
    //@ts-ignore
    let mediaItem = mediaOperations.getMediaItemById(mediaID);
    if (isWeb()) {
      DocumentDownloader.downloadFile(
        mediaItem.localPath,
        `${mediaItem.messageID}_${mediaItem.contentUrl}`,
        mediaItem.mimeType
      );
    } else {
      const onSuccess = (url) => {
        DocumentDownloader.downloadFile(
          url,
          `${mediaItem.messageID}_${mediaItem.contentUrl}`,
          mediaItem.mimeType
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
    return <Icon type="antdesign" name="arrowdown" size={24} color="black" />;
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

  // helper method that is sends a message
  console.log('isModalImage', isModalImage);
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
        scrollToBottomComponent={isWeb() && renderScrollToBottomComponent}
      />
      {/* {isModalImage && (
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
      )} */}
    </View>
  );
};
