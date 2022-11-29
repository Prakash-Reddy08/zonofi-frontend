import React from 'react';
import { Provider, useDispatch } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { RootNavigator } from '../navigation';
import {
  getChannelById,
  getFCMToken,
  getUserData,
  persistor,
  store,
  storeFCMToken,
} from '@zonofi/seller-rtk-store';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { DefaultTheme, Provider as ThemeProvider } from 'react-native-paper';
import { colors, isWeb } from '@zonofi/shared';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { ToastComponent } from '@zonofi/seller-design-system';
import { getConfigValue } from '@zonofi/shared';
import _ from 'lodash';
import { PubNubProvider } from 'pubnub-react';
import PubNub from 'pubnub';
import { ZonoDarkTheme } from './themes';
import EStyleSheet from 'react-native-extended-stylesheet';
import notifee, {
  AndroidColor,
  AndroidStyle,
  EventType,
} from '@notifee/react-native';
import messaging, {
  FirebaseMessagingTypes,
} from '@react-native-firebase/messaging';
import { Alert, Button, Dimensions } from 'react-native';
import {
  useAppSelector,
  usePubNubService,
  addChannelMessages,
} from '@zonofi/seller-utilities';
import { useNavigationContainerRef } from '@react-navigation/native';
import {
  navigationRef,
  SELLER_NATIVE_APP_ROUTES,
} from '@zonofi/zono-money-helpers';
import moment from 'moment';
import { v4 as uuidv4 } from 'uuid';

const entireScreenWidth = Dimensions.get('window').width;
const rem = !isWeb() ? entireScreenWidth / 411 : 1;
EStyleSheet.build({
  $rem: rem,
});

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.black.color,
  },
};

const pubNubClient = new PubNub({
  publishKey: getConfigValue('PUBNUB_PUBLISH_KEY'),
  subscribeKey: getConfigValue('PUBNUB_SUBSCRIBE_KEY'),
  secretKey: getConfigValue('PUBNUB_SECRET_KEY'),
  uuid: _.uniqueId(),
});

const App = () => {
  //SUBSCRIBE TO FIREBASE
  const onMessageReceived = async (
    message: FirebaseMessagingTypes.RemoteMessage
  ) => {
    console.log(JSON.stringify(message), 'notification onMessageRecieved');
    const channelId = await notifee.createChannel({
      id: 'default',
      name: 'Default Channel',
    });
    // Display a notification
    await notifee.displayNotification({
      title: message.notification.title,
      body: message.notification.body,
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

  React.useEffect(() => {
    const unsubscribe = messaging().onMessage(onMessageReceived);
    return () => {
      unsubscribe();
    };
  }, []);

  const formatAndStoreMessage = (message = {}, input: string, channelItem) => {
    const user = getUserData(store?.getState());
    const userData = user;
    console.log(user, input, channelItem, 'notification 12355');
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
      text: input || '',
      //@ts-ignore
      location: [],
      // message.location
      //   ? //@ts-ignore
      //     [message.location.latitude, message.location.longitude]
      //   : [],
      //@ts-ignore
      messageType: message.messageType || '',
      channelID: channelItem?.id,
      //@ts-ignore
      createdAt: Number(createdAt) || createdAt,
      senderID: user.id,
      //@ts-ignore
      contentType: message.contentType || 'text',
      status: 'toBeSent',
      //@ts-ignore
      additionalInfo: message.additionalInfo ? message.additionalInfo : [],
      user: userToContactData,
      memberIds: [],
      // channelItem.channelType === 'C' && !!replyingFor
      //   ? [replyingFor.user?.id]
      //   : [],
      //@ts-ignore
      system: message.system ? message.system : !!message.messageType,
      isChannel: true,
      repliedFor: '',
      //@ts-ignore
      data: { ...message.data, channelType: channelItem.channelType } || {},
    };
    addChannelMessages(
      {
        channelID: channelItem.id,
        messages: [newMessage],
        updateCount: false,
        userId: user.id,
      },
      true,
      pubNubClient
    );
  };
  //FOREGROUND EVENT
  //WHEN APP OPEN ->
  React.useEffect(() => {
    const t = notifee.onForegroundEvent(({ type, detail }) => {
      switch (type) {
        case EventType.DISMISSED:
          console.log('User dismissed notification', detail.notification);
          break;
        case EventType.PRESS:
          const ready = navigationRef.isReady();
          console.log(
            ready,
            JSON.stringify(detail),
            type,
            'channelId',
            JSON.parse(detail.notification.data?.params).channelId,
            'notification FOREGROUND EVENT PRESS'
          );
          ready
            ? navigationRef.navigate(SELLER_NATIVE_APP_ROUTES.CHATS_STACK, {
                screen: SELLER_NATIVE_APP_ROUTES.CHATBOX_SCREEN,
                params: {
                  channelId: JSON.parse(detail.notification.data?.params)
                    .channelId,
                },
              })
            : null;
        case EventType.ACTION_PRESS:
          console.log(
            JSON.stringify(detail),
            type,
            'channelId',
            JSON.parse(detail.notification.data?.params).channelId,
            'notification FOREGROUND EVENT'
          );
          const channel = getChannelById(
            JSON.parse(detail.notification.data?.params).channelId
          );
          formatAndStoreMessage({}, detail.input, channel);
          break;
      }
    });

    return () => {
      t();
    };
  }, []);

  //APP OPEN EVENT -
  async function bootstrap() {
    // const initialNotification = await notifee.getInitialNotification();

    messaging()
      .getInitialNotification()
      .then((remoteMessage) => {
        console.log(
          'Notification caused app to open from quit state:',
          JSON.parse(remoteMessage.data.params).channelId,
          navigationRef.isReady(),
          _.isNil(remoteMessage.data.params)
        ); // always prints null
        if (!_.isNil(JSON.parse(remoteMessage.data.params).channelId)) {
          navigationRef.isReady()
            ? navigationRef.navigate(SELLER_NATIVE_APP_ROUTES.CHATS_STACK, {
                screen: SELLER_NATIVE_APP_ROUTES.CHATBOX_SCREEN,
                params: {
                  channelId: JSON.parse(remoteMessage.data.params).channelId,
                },
              })
            : null;
          // Never reached
          // Alert.alert('here');
          // console.log(
          //   'Notification caused app to open from quit state:',
          //   remoteMessage
          // );
        }
      });
  }

  const bootstrap1 = () => {};
  React.useEffect(() => {
    bootstrap()
      .then(() => {
        console.log('initialNotification opened');
      })
      .catch(console.error);
  }, []);

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <BottomSheetModalProvider>
            <ThemeProvider theme={ZonoDarkTheme}>
              <PubNubProvider client={pubNubClient}>
                <RootNavigator />
              </PubNubProvider>
            </ThemeProvider>
          </BottomSheetModalProvider>
        </GestureHandlerRootView>
      </PersistGate>
      {/* <Button title="PRESS" onPress={onMessageReceived} /> */}
      <ToastComponent />
    </Provider>
  );
};

export default App;
