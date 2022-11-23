import React from 'react';

import { View, Text } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { v4 as uuidv4 } from 'uuid';
import { Button, useTheme } from 'react-native-paper';
import { useLinkTo, useNavigation } from '@react-navigation/native';
import {
  dispatch,
  getMediaItemById,
  getMessageById,
  getUserData,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { useAppSelector, usePubNubService } from '@zonofi/seller-utilities';
import moment from 'moment';
import { isWeb } from '@zonofi/shared';
import { BottomSheetScrollView } from '@gorhom/bottom-sheet';
import { ForwardChannelsList } from '../../lib';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-easy-icon';

/* eslint-disable-next-line */
export interface ForwardChatProps {
  closeForwardModal: () => void;
}

export const ForwardChat: React.FC<ForwardChatProps> = ({
  closeForwardModal,
}) => {
  const userData = useAppSelector(getUserData);
  // const navigation = useNavigation();
  const [selectedChannels, setSelectedChannels] = React.useState(new Map());
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const linkTo = useLinkTo();
  const { addChannelMessages } = usePubNubService();

  const onChannelClicked = (item) => {
    let oldSelectedChannels = new Map(selectedChannels);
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
    let messageID = '';
    // urlParams?.messageID ?? '';
    // let messageID = 'd1875505-7222-4ca8-9c06-cc1cf1f5e36c';
    let mediaID = '';
    // urlParams?.mediaID ?? '';
    // let mediaID = '';
    let mediaItem: any = {};
    let message: any = {};
    let copyMsg: any = {};
    let oldMessageID = '';
    let oldChannelID = '';
    let oldFileName = '';
    let isMessageWithImages = false;

    const isImageWithoutMessage = !!mediaID;
    if (messageID) {
      let message = getMessageById(messageID);
      let copyMsgData = message.data?.items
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
      avatar: userData.avatar,
      name: userData.name,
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
          let newItem = { ...mediaObj };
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
        let newItem = { ...mediaObj };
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
        contentType: copyMsg.contentType,
        status: 'toBeSent',
        additionalInfo: copyMsg?.additionalInfo ?? [],
        user: userToContactData,
        system: copyMsg?.system ?? false,
        isChannel: true,
        repliedFor: '',
        data: items.length
          ? { ...copyMsg?.data, items: items }
          : copyMsg?.data ?? {},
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

        // const response = await Api.post('images/copy', params);
        // console.log('response in upload images', params, response);
        // console.log('media itm', newMessage.data.items);

        // if (response) {
        //   dispatch(
        //     messagesOperations.addChannelMessages({
        //       channelID,
        //       messages: [newMessage],
        //       updateCount: true,
        //     })
        //   );
        // }
      } else {
        dispatch(
          addChannelMessages({
            channelID,
            messages: [newMessage],
            updateCount: true,
          })
        );
      }

      // forwardMessages.push(newMessage);
    });

    if (isWeb()) {
      // closeForwardModal({
      //   param: 'rootModal',
      //   value: { visible: false, url: '' },
      // });
      // if (selectedChannels.size > 1) {
      //   linkTo(`/admin/channels/chat?channelID=${oldChannelID}`);
      //   // console.log('CHANNELID');
      // } else {
      //   linkTo(
      //     `/admin/channels/chat?channelID=${
      //       Array.from(selectedChannels.keys())[0]
      //     }`
      //   );
      // }
    } else {
      if (selectedChannels.size > 1) {
        //WHAT?
        //TO-DO
      } else {
        // navigation.navigate(SELLER_NATIVE_APP_ROUTES.CHATS_STACK, {
        //   screen: SELLER_NATIVE_APP_ROUTES.CHATBOX_SCREEN,
        //   params: { channelId: Array.from(selectedChannels.keys())[0] },
        // });
      }
      // linkTo()
    }

    // console.log('forward 3', forwardMessages);

    // dispatch(
    //   messagesOperations.updateMessagesWithoutChannelID({
    //     messages: forwardMessages,
    //   }),
    // );
  };
  let canSend = selectedChannels.size;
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

        <BottomSheetScrollView
          style={styles.container}
          showsVerticalScrollIndicator={false}
        >
          <View style={{}}>
            {/* <ChannelsList
                channels={channels}
                onForwardClick={onForwardClick}
                selectedChannels={selectedChannels}
                onChannelClicked={onChannelClicked}
              /> */}
            <ForwardChannelsList />
          </View>
        </BottomSheetScrollView>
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
                {` Forward to ${selectedChannels.size} chat${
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
