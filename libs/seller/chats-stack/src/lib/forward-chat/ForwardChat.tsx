import React from 'react';
import { View, Text } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { v4 as uuidv4 } from 'uuid';
import { Button, useTheme } from 'react-native-paper';
import { useLinkTo, useNavigation } from '@react-navigation/native';
import {
  getMediaItemById,
  getMessageById,
  getUserData,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { useAppSelector, usePubNubService } from '@zonofi/seller-utilities';
import moment from 'moment';
import { isWeb } from '@zonofi/shared';
import { BottomSheetView } from '@gorhom/bottom-sheet';
import { ForwardChannelsList } from '../../lib';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-easy-icon';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';

/* eslint-disable-next-line */
export interface ForwardChatProps {
  closeForwardModal: () => void;
  selectedMessage: any;
}

export const ForwardChat: React.FC<ForwardChatProps> = ({
  closeForwardModal,
  selectedMessage,
}) => {
  const userData = useAppSelector(getUserData);
  const navigation = useNavigation();
  const [selectedChannels, setSelectedChannels] = React.useState(new Map());
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const linkTo = useLinkTo();
  const { addChannelMessages } = usePubNubService();

  const getMediaFromV1 = (mediaItem) => {
    return mediaItem.map((x) => {
      return {
        _id: x.mediaID,
        cUrl: x.contentUrl, // file Name
        path: x.localPath, // local path
        sSts: x.storageStatus, // store status
        mime: x.mimeType,
        cntType: x.contentType, //content Type
        isL: true, // Is Loading
        size: x.size,
        name: x.contentUrl,
        cId: x.channelID,
      };
    });
  };

  const getMessageFromV1 = (message) => {
    const messageV2 = {
      _id: message._id,
      chnType:
        message.data.channelType ||
        (message?.data?.items?.length > 0
          ? message?.data?.items[0]?.channelType ?? 'T'
          : null),
      status: message.status,
      cAt: message.createdAt,
      type: message.contentType || message.messageType,
      cId: message.channelID,
      text: message.text,
      sId: message.senderID,
      rFor: message.repliedFor,
      sSts: message.storageStatus,
      user: {
        fName: message.user.firstName,
        lName: message.user.lastName ?? '',
        mbl: message.user.mobile ?? '',
        email: message.user.email ?? '',
      },
      system:
        message.messageType === 'CLAIM' ||
        message.messageType === 'CLAIMS' ||
        message.messageType === 'CLMC' ||
        message.messageType === 'ORDER',
      _v: 2,
    };

    if (message.messageType === 'ORDER') {
      messageV2.data = getOrderItemsFromV1(message?.data);
    }
    if (message.messageType === 'CLAIMS') {
      messageV2.data = getClaimItemsFromV1(message?.data);
    }
    if (message.contentType === 'image' || message.contentType === 'document') {
      const mediaData = getMediaFromV1(message.data.items)?.filter(
        (x) => x.mime !== undefined && x._id !== undefined
      );
      if (!_.isEmpty(mediaData)) {
        messageV2.media = mediaData;
      }
    }
    return messageV2;
  };

  const getOrderItemsFromV1 = (orderData) => {
    return {
      orderId: orderData?.orderId,
      totalWithTax: orderData?.totalWithTax,
      refOrderNumber: orderData?.refOrderNumber,
      suggestedOrderNumber: orderData?.suggestedOrderNumber,
      principalWorkspaceId: orderData?.principalWorkspaceId,
      profilePic: orderData?.profilePic,
      generationType: orderData?.generationType,
      eventStatus: orderData?.eventStatus,
      eventTimestamp: orderData?.eventTimestamp,
      itemCount: orderData?.itemCount,
      erpOrderNumber: orderData?.erpOrderNumber,
      orderDate: orderData?.orderDate,
      billingRefNumber: orderData?.billingRefNumber,
      status: orderData?.status,
    };
  };
  const getClaimItemsFromV1 = (claimData) => {
    return {
      channelId: claimData?.channelId,
      channelName: claimData?.channelName,
      channelType: claimData?.channelType,
      claimActivityCount: claimData?.claimActivityCount,
      claimCode: claimData?.claimCode,
      claimId: claimData?.claimId,
      claimLockTime: claimData?.claimLockTime,
      claimMonth: claimData?.claimMonth,
      claimSubmissionDate: claimData?.claimSubmissionDate,
      claimYear: claimData?.claimYear,
      claimedActivityCount: claimData?.claimedActivityCount,
      claimedAmount: claimData?.claimedAmount,
      eventStatus: claimData?.eventStatus,
      inviteId: claimData?.inviteId,
      invoiceRefNumber: claimData?.invoiceRefNumber,
      nonClaimedActivityCount: claimData?.nonClaimedActivityCount,
      principalWorkspaceId: claimData?.principalWorkspaceId,
      profilePic: claimData?.profilePic,
      status: claimData?.status,
      taxAmount: claimData?.taxAmount,
      totalAmount: claimData?.totalAmount,
    };
  };

  const onChannelClicked = (item) => {
    const oldSelectedChannels = new Map(selectedChannels);
    if (oldSelectedChannels.get(`${item.id}`)) {
      oldSelectedChannels.delete(`${item.id}`);
    } else {
      oldSelectedChannels.set(`${item.id}`, item);
    }
    setSelectedChannels(oldSelectedChannels);
  };

  const onForwardClick = async () => {
    /*
    1. Forwarding message with Images/without images
    2. Forwarding Image
    */
    const messageID = selectedMessage?._id;
    // urlParams?.messageID ?? '';
    // let messageID = 'd1875505-7222-4ca8-9c06-cc1cf1f5e36c';
    const mediaID = '';
    // urlParams?.mediaID ?? '';
    // let mediaID = '';
    const mediaItem: any = {};
    const message: any = {};
    let copyMsg: any = {};
    let oldMessageID = '';
    let oldChannelID = '';
    let oldFileName = '';
    let isMessageWithImages = false;

    const isImageWithoutMessage = !!mediaID;
    if (messageID) {
      const message = getMessageById(messageID);
      const copyMsgData = message.data?.items
        ? { ...(message.data ?? {}), items: message.data.items }
        : message.data;
      copyMsg = { ...message, data: copyMsgData };
      isMessageWithImages = !_.isEmpty(copyMsg.data?.items);
      oldMessageID = messageID;
      oldChannelID = message.channelID;
    }

    console.log(oldChannelID, 'older', oldMessageID);

    const userToContactData = {
      mobile: userData.mobile,
      firstName: userData.firstName,
      lastName: userData.lastName,
      company: userData.company,
      email: userData.email,
      id: userData.id,
      avatar: userData?.avatar,
      name: userData?.name,
      isTappitUser: true,
      inPhoneBook: true,
      systemFirstName: userData.firstName,
      systemLastName: '',
      lastAccessedTime: 0,
      city: userData.city,
      subtitle: userData.subtitle,
    };

    Array.from(selectedChannels.keys()).map(async (channelID) => {
      const newMsgID = uuidv4();
      let items = [],
        mediaObj;

      if (isMessageWithImages) {
        items = copyMsg.data.items.map((item) => {
          mediaObj = getMediaItemById(item);
          const newItem = { ...mediaObj };
          newItem.mediaID = uuidv4();
          newItem.messageID = newMsgID;
          newItem.channelID = channelID;
          newItem.localPath = '';
          newItem.storageStatus = 'P';
          newItem.isLoading = true;
          return newItem;
        });
      } else if (isImageWithoutMessage) {
        mediaObj = getMediaItemById(mediaID);
        oldChannelID = mediaObj.channelID;
        oldMessageID = mediaObj.messageID;
        oldFileName = mediaObj.contentUrl;
        const lastIndex = mediaObj.contentUrl.lastIndexOf('.');
        const fileExt = mediaObj.contentUrl.substr(lastIndex + 1);
        const newItem = { ...mediaObj };
        newItem.mediaID = uuidv4();
        newItem.channelID = channelID;
        newItem.messageID = newMsgID;
        newItem.contentUrl = `01.${fileExt}`;
        newItem.localPath = '';
        newItem.storageStatus = 'P';
        newItem.isLoading = true;
        copyMsg = {
          messageType: '',
          contentType: 'image',
          data: {},
        };
        items = [newItem];
      }

      const newMessage = {
        _id: newMsgID,
        text: copyMsg.text || '',
        location: copyMsg?.location?.latitude
          ? [copyMsg.location.latitude, copyMsg.location.longitude]
          : [],
        messageType: copyMsg.messageType || '',
        channelID,
        createdAt: moment().valueOf(),
        senderID: userData.id,
        contentType: copyMsg.contentType || copyMsg.type,
        status: 'toBeSent',
        additionalInfo: copyMsg?.additionalInfo ?? [],
        user: userToContactData,
        system: copyMsg?.system ?? false,
        isChannel: true,
        repliedFor: '',
        data: items.length
          ? {
              ...copyMsg?.data,
              items: items,
              channelType: copyMsg?.data?.channelType || copyMsg.chnType,
            }
          : {
              ...copyMsg?.data,
              channelType: copyMsg?.data?.channelType || copyMsg.chnType,
            } ?? {},
        messageSubtype: 'FRWD',
      };
      if (isMessageWithImages || isImageWithoutMessage) {
        let params: any = {
          sourceChannelId: mediaObj?.channelID ?? oldChannelID,
          destinationMessageId: newMsgID,
          sourceMessageId: mediaObj?.messageID ?? oldMessageID,
          destinationChannelId: channelID,
        };
        if (isImageWithoutMessage) {
          params = {
            ...params,
            oldFileName,
            newFileName: newMessage.data.items[0].contentUrl,
          };
        }
        const response = await Api.post('images/copy', params);
        console.log('response in upload images', params, response);
        console.log('media itm', newMessage.data.items);
        const v2Mess = getMessageFromV1(newMessage);

        if (response) {
          addChannelMessages({
            channelID,
            messages: [v2Mess],
            updateCount: true,
          });
        }
      } else {
        const v2Mess = getMessageFromV1(newMessage);
        addChannelMessages({
          channelID,
          messages: [v2Mess],
          updateCount: true,
          userId: userData.id,
        });
      }

      // forwardMessages.push(newMessage);
    });

    if (selectedChannels.size > 1) {
      navigation.goBack();
    } else {
      navigation.navigate(SELLER_NATIVE_APP_ROUTES.CHATS_STACK, {
        screen: SELLER_NATIVE_APP_ROUTES.CHATBOX_SCREEN,
        params: { channelId: Array.from(selectedChannels.keys())[0] },
      });
    }
  };
  const canSend = selectedChannels.size;

  return (
    <>
      <View
        style={{
          flex: 1,
          backgroundColor: '#21222b',
        }}
      >
        {!isWeb() ? (
          // <Header goBack={() => props.navigation.goBack()} />
          <View />
        ) : (
          <View style={{ alignSelf: 'center', marginTop: 25 }}>
            <Text style={[fonts.regular, fontSize.h1, { color: colors.white }]}>
              Forward to...
            </Text>
          </View>
        )}

        <BottomSheetView style={styles.container}>
          <ForwardChannelsList
            forwardSelectedChannels={selectedChannels}
            onChannelPress={onChannelClicked}
          />
        </BottomSheetView>
      </View>
      {canSend ? (
        <View>
          <LinearGradient
            colors={['#50c9ff', '#007ab2']}
            start={{ y: 0.0, x: 0.0 }}
            end={{ y: 0.0, x: 1.0 }}
            style={styles.linearGradient}
          >
            <Button
              uppercase={false}
              style={[styles.forwardButton]}
              disabled={false}
              onPress={onForwardClick}
            >
              <Icon
                type="entypo"
                name="forward"
                style={styles.editIcon}
                color="#fff"
              />
              <Text
                style={[
                  fonts.semiBold,
                  fontSize.p2,
                  styles.forwardText,
                  { color: colors.white, justifyContent: 'center' },
                ]}
              >
                {`Forward to ${selectedChannels.size} chat${
                  selectedChannels.size > 1 ? 's' : ''
                }`}
              </Text>
            </Button>
          </LinearGradient>
        </View>
      ) : null}
    </>
  );
};

const styles = EStyleSheet.create({
  // ModalBackground: {
  //   width: '100%',
  //   height: '100%',
  //   backgroundColor: 'rgba(0, 0, 0, 0.9)',
  //   paddingBottom: 20,
  // },
  // Modal: {
  //   borderRadius: 6,
  //   width: '42%',
  //   //height: '60%',
  //   margin: 'auto',
  //   backgroundColor: 'rgba(52, 52, 52, 1)',
  //   shadowColor: '#000',
  // },
  container: {
    flex: 1,

    marginBottom: '90rem',
  },
  linearGradientweb: {
    borderRadius: '5rem',
    marginTop: '10rem',
    position: 'absolute',
    bottom: '15rem',
    right: 0,
    marginHorizontal: '30rem',
    justifyContent: 'center',
    width: '52.5%',
    left: '22%',
  },
  linearGradient: {
    borderRadius: '5rem',
    marginTop: '10rem',
    position: 'absolute',
    bottom: '15rem',
    left: 0,
    right: 0,
    marginHorizontal: '30rem',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  forwardButton: {
    width: '363rem',
    height: '56rem',
    borderRadius: '6rem',
    justifyContent: 'center',
    alignSelf: 'center',
  },
});
