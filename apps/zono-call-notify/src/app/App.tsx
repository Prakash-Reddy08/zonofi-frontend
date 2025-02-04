import React, { useEffect, useRef } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  ScrollView,
  StatusBar,
  Text,
} from 'react-native';
import firebase from '@react-native-firebase/app';
import messaging from '@react-native-firebase/messaging';
import notifee, { AndroidImportance } from '@notifee/react-native';
import RNCallKeep from 'react-native-callkeep';
import uuid from 'uuid';

const getNewUuid = () => uuid.v4().toLowerCase();

export const App = () => {
  const isFirebaseInitialized = firebase.apps.length > 0;

  const scrollViewRef = useRef<null | ScrollView>(null);
  const createChannel = () => {
    return notifee.createChannel({
      id: 'call',
      name: 'Default Channel',
      sound: 'default',
      importance: AndroidImportance.HIGH,
      vibration: true,
      vibrationPattern: [300, 500],
    });
  };

  const setupCallKeep = async () => {
    const channelId = await createChannel();
    try {
      await RNCallKeep.setup({
        ios: {
          appName: 'appszonocallnotify',
        },
        android: {
          alertTitle: 'Permissions required',
          alertDescription: 'This app needs permission to manage calls',
          cancelButton: 'Cancel',
          okButton: 'OK',
          foregroundService: {
            channelId: channelId,
            channelName: 'Incoming Calls',
            notificationTitle: 'YourApp is running',
            notificationIcon: 'ic_launcher',
          },
          additionalPermissions: [],
        },
      });
    } catch (error) {
      console.error('CallKeep setup error:', error);
    }
  };

  useEffect(() => {
    // Initialize CallKeep
    setupCallKeep();

    // Get the FCM Token
    messaging()
      .getToken()
      .then((token) => {
        console.log('FCM Token:-----<>>>', token);
      })
      .catch((error) => {
        console.log('Error fetching FCM token:-----<>>>', error);
      });

    // Foreground Notifications Handler
    const unsubscribeOnMessage = messaging().onMessage(
      async (remoteMessage) => {
        console.log('Foreground notification:-----<>>>', remoteMessage);
        showIncomingCallNotification(remoteMessage);
      }
    );

    // Background Notifications Handler

    messaging().setBackgroundMessageHandler(async (remoteMessage) => {
      console.log('Background notification:-----<>>>', remoteMessage);
      showIncomingCallNotification(remoteMessage);
    });

    return unsubscribeOnMessage;
  }, []);

  // Display incoming call notification using notifee
  const showIncomingCallNotification = async (remoteMessage: any) => {
    const callUUID = getNewUuid();
    RNCallKeep.displayIncomingCall(callUUID, '7428119121', 'number');
  };

  return (
    <>
      <StatusBar barStyle="light-content" />
      <SafeAreaView>
        <ScrollView
          ref={(ref) => {
            scrollViewRef.current = ref;
          }}
          contentInsetAdjustmentBehavior="automatic"
          style={styles.scrollView}
        >
          <Text>
            {isFirebaseInitialized
              ? 'Firebase Initialized'
              : 'Firebase Not Initialized'}
          </Text>
        </ScrollView>
      </SafeAreaView>
    </>
  );
};
const styles = StyleSheet.create({
  scrollView: {
    backgroundColor: '#ffffff',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default App;
