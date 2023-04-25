import React, { useState } from 'react';
import { Text, View, ScrollView } from 'react-native';
import { connect } from 'react-redux';
import { Button, useTheme } from 'react-native-paper';
import { useLinkTo } from '@react-navigation/native';
import EStyleSheet from 'react-native-extended-stylesheet';
import Header from './Header';
import ChannelsList from './ChannelsList';
import { isWeb, createUUID } from '@zonofi/seller-helpers';
import _isEmpty from 'lodash/isEmpty';
import moment from 'moment';

// removed seller store

// import {
//   dispatch,
//   userOperations,
//   channelsOperations,
//   messagesOperations,
//   mediaOperations,
//   UserModel,
//   sessionOperations,
//   channelModel,
//   workspacesOperations,
//   groupOperations,
// } from '@zonofi/seller-store';
import { Api } from '@zonofi/seller-helpers';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-easy-icon';

// interface ForwardProps {
//   channels: channelModel[];
//   navigation: any;
//   route: any;
//   userData: UserModel;
//   urlParams: any;
//   closeForwardModal: Function;
//   customerGroupData: any;
//   workspaceData: any;
//   user: any;
//   handleLeaveChannelToServer: any;
// }

const isWebPlatform = isWeb();

const ForwardContainer = (props) => {
  const {
    channels,
    route,
    userData,
    urlParams,
    customerGroupData,
    workspaceData,
    user,
    handleLeaveChannelToServer,
  } = props;
  const [selectedChannels, setSelectedChannels] = useState(new Map());
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const linkTo = useLinkTo();
  const [channelID, setChannelID] = useState('');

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
    let messageID = urlParams?.messageID ?? '';
    // let messageID = 'd1875505-7222-4ca8-9c06-cc1cf1f5e36c';
    let mediaID = urlParams?.mediaID ?? '';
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
      //@ts-ignore
      let message = messagesOperations.getMessageById(messageID);
      let copyMsgData = message.data?.items
        ? { ...(message.data ?? {}), items: message.data.items }
        : message.data;
      copyMsg = { ...message, data: copyMsgData };
      isMessageWithImages = !_isEmpty(copyMsg.data?.items);
      oldMessageID = messageID;
      oldChannelID = message.channelID;
    }

    console.log(oldChannelID, 'older', oldMessageID);
    const { userData } = props;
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

    // let forwardMessages = [];
    console.log('forward 1');

    Array.from(selectedChannels.keys()).map(async (channelID) => {
      const newMsgID = createUUID();
      // message with images
      let items = [],
        mediaObj;
      if (isMessageWithImages) {
        items = copyMsg.data.items.map((item) => {
          //@ts-ignore
          mediaObj = mediaOperations.getMediaItemById(item);
          let newItem = { ...mediaObj };
          console.log('new item', item, newItem, mediaObj);
          newItem.mediaID = createUUID();
          newItem.messageID = newMsgID;
          newItem.channelID = channelID;
          newItem.localPath = '';
          newItem.storageStatus = 'P';
          newItem.isLoading = true;
          return newItem;
        });
      } else if (isImageWithoutMessage) {
        //@ts-ignore
        mediaObj = mediaOperations.getMediaItemById(mediaID);
        oldChannelID = mediaObj.channelID;
        oldMessageID = mediaObj.messageID;
        oldFileName = mediaObj.contentUrl;
        const lastIndex = mediaObj.contentUrl.lastIndexOf('.');
        const fileExt = mediaObj.contentUrl.substr(lastIndex + 1);
        let newItem = { ...mediaObj };
        newItem.mediaID = createUUID();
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

      console.log('forward 2');
      const newMessage = {
        _id: newMsgID,
        text: copyMsg.text || '',
        // text: 'test',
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
      console.log('forward 3', isImageWithoutMessage, newMessage);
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
        // console.log('response in upload images', params, response);
        // console.log('media itm', newMessage.data.items);

        if (response) {
          // dispatch(
          //   messagesOperations.addChannelMessages({
          //     channelID,
          //     messages: [newMessage],
          //     updateCount: true,
          //   })
          // );
        }
      } else {
        // dispatch(
        //   messagesOperations.addChannelMessages({
        //     channelID,
        //     messages: [newMessage],
        //     updateCount: true,
        //   })
        // );
      }

      // forwardMessages.push(newMessage);
    });

    if (isWeb()) {
      props.closeForwardModal({
        param: 'rootModal',
        value: { visible: false, url: '' },
      });

      if (selectedChannels.size > 1) {
        linkTo(`/admin/channels/chat?channelID=${oldChannelID}`);
        // console.log('CHANNELID');
      } else {
        linkTo(
          `/admin/channels/chat?channelID=${
            Array.from(selectedChannels.keys())[0]
          }`
        );
      }
    } else {
      if (selectedChannels.size > 1) {
        props.navigation.goBack();
      } else {
        linkTo(
          `/admin/channels/chat?channelID=${
            Array.from(selectedChannels.keys())[0]
          }`
        );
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
          <Header goBack={() => props.navigation.goBack()} />
        ) : (
          <View style={{ alignSelf: 'center', marginTop: 25 }}>
            <Text style={[fonts.regular, fontSize.h1, { color: colors.white }]}>
              Forward to...
            </Text>
          </View>
        )}

        {!isWeb() ? (
          <ScrollView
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
            </View>
          </ScrollView>
        ) : (
          <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
          >
            <View
              style={{
                top: 20,
              }}
            >
              {/* <ChannelsList
                channels={channels}
                onForwardClick={onForwardClick}
                selectedChannels={selectedChannels}
                onChannelClicked={onChannelClicked}
              /> */}
            </View>
          </ScrollView>
        )}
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

const mapStateToProps = (state) => {
  // let user = userOperations.getUser();
  // //@ts-ignore
  // let channels = channelsOperations.getAllChannels();
  // //@ts-ignore
  // let workspaceData = workspacesOperations.getWorkspaceById(user?.workspaceId);
  // return {
  //   workspaceData: workspaceData,
  //   userData: user,
  //   channels,
  //   customerGroupData: groupOperations.getCustomerChannelItems(),
  // };
};

const mapDispatchToProps = {
  // closeForwardModal: sessionOperations.writeSessionData,
};

export default connect(mapStateToProps, mapDispatchToProps)(ForwardContainer);
