import { AppRegistry } from 'react-native';
import App from './app/App';
import 'react-native-gesture-handler';
import 'react-native-get-random-values';
import notifee, { AndroidColor } from '@notifee/react-native';
import PubNub from 'pubnub';
import messaging, {
  FirebaseMessagingTypes,
} from '@react-native-firebase/messaging';
import { getConfigValue } from '@zonofi/shared';
import _ from 'lodash';
import { addChannelMessages } from '@zonofi/seller-utilities';
import { getChannelById, getUserData, store } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { v4 as uuidv4 } from 'uuid';

const pubNubClient = new PubNub({
  publishKey: getConfigValue('PUBNUB_PUBLISH_KEY'),
  subscribeKey: getConfigValue('PUBNUB_SUBSCRIBE_KEY'),
  secretKey: getConfigValue('PUBNUB_SECRET_KEY'),
  uuid: _.uniqueId(),
});

const formatAndStoreMessage = (
  message = {},
  input: string,
  userId: string,
  channelId
) => {
  // const user = store.getState()?.userAuth?.userData;
  // const userData = user;
  console.log(userId, input, channelId, 'notification 12355');
  // const userToContactData = {
  //   mobile: userData.mobile,
  //   firstName: userData.firstName,
  //   lastName: userData.lastName,
  //   company: userData.company,
  //   email: userData.email,
  //   id: userData.id,
  //   avatar: userData.avatar,
  //   name: userData.name,
  //   isTappitUser: true,
  //   inPhoneBook: true,
  //   systemFirstName: userData.firstName,
  //   systemLastName: '',
  //   lastAccessedTime: 0,
  //   city: userData.city,
  //   subtitle: userData.subtitle,
  //   workspaceId: userData.workspaceId,
  // };
  const buildRecipients = [];
  //@ts-ignore
  const newMsgID = message._id || uuidv4();
  const createdAt = moment().valueOf();
  const newMessage = {
    _id: newMsgID,
    //@ts-ignore
    text: input || '',
    //@ts-ignore
    location: [],
    // message.location
    //   ? //@ts-ignore
    //     [message.location.latitude, message.location.longitude]
    //   : [],
    //@ts-ignore
    messageType: message.messageType || '',
    channelID: channelId,
    //@ts-ignore
    createdAt: Number(createdAt) || createdAt,
    senderID: userId,
    //@ts-ignore
    contentType: message.contentType || 'text',
    status: 'toBeSent',
    //@ts-ignore
    additionalInfo: message.additionalInfo ? message.additionalInfo : [],
    // user: userToContactData,
    memberIds: [],
    // channelItem.channelType === 'C' && !!replyingFor
    //   ? [replyingFor.user?.id]
    //   : [],
    //@ts-ignore
    system: message.system ? message.system : !!message.messageType,
    isChannel: true,
    repliedFor: '',
    //@ts-ignore
    data: { ...message.data, channelType: '' } || {},
  };
  addChannelMessages(
    {
      channelID: channelId,
      messages: [newMessage],
      updateCount: false,
      userId: userId,
    },
    true,
    pubNubClient
  );
};

notifee.onBackgroundEvent(async ({ type, detail }) => {
  const { notification, pressAction, input } = detail;
  console.log(JSON.stringify(detail), input, 'notification 123');
  formatAndStoreMessage(
    {},
    input,
    detail.notification.data.userId,
    JSON.parse(detail.notification.data?.params).channelId
  );
});

const onMessageReceived = async (
  message: FirebaseMessagingTypes.RemoteMessage
) => {
  console.log(message, 'MESS');
  //   const channelId = notifee.createChannel({
  //     id: 'default',
  //     name: 'Default Channel',
  //   });
  const channelId = await notifee.createChannel({
    id: 'default',
    name: 'Default Channel',
  });

  // Display a notification
  notifee.displayNotification({
    title: `${message.notification.title} BACK`,
    body: `${message.notification.body} BACK`,
    data: message.data,
    android: {
      color: AndroidColor.PURPLE,

      // style: { type: AndroidStyle.MESSAGING },
      channelId: channelId,
      actions: [
        {
          title: 'Reply',
          icon: 'https://my-cdn.com/icons/reply.png',
          pressAction: {
            id: 'reply',
          },
          input: true,
        },
      ],
    },
  });
};

messaging().setBackgroundMessageHandler(onMessageReceived);

AppRegistry.registerComponent('Zono', () => App);
