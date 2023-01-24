// import messaging from '@react-native-firebase/messaging';
import {
  dispatch,
  getFCMToken,
  store,
  storeFCMToken,
  useUpdateFCMTokenMutation,
} from '@zonofi/seller-rtk-store';
import { AppName, DevicePlatform } from '@zonofi/shared';

export const useFCMService = () => {
  const fcmToken = getFCMToken(store.getState());
  const [updateToken] = useUpdateFCMTokenMutation();

  const initializeAndDispatchFCMToken = async (userId: string) => {
    // await messaging().registerDeviceForRemoteMessages();
    // const token = await messaging().getToken();
    const token = '';
    if (fcmToken !== token && userId) {
      updateToken({
        appName: AppName.SELLER,
        token: token,
        userId: userId,
        devicePlatform: DevicePlatform.ANDROID,
      });
      dispatch(storeFCMToken(token));
    }
    return token;
  };
  return {
    initializeAndDispatchFCMToken,
  };
};
