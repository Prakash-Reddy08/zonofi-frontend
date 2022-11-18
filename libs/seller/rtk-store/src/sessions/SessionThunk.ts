import { axiosApi as Api } from '../api';
import { Platform } from 'react-native';

const VersionNumber = {};

export const sendFcmToServer = (payload) => async (dispatch) => {
  try {
    const response = await Api.post(`pntoken`, payload);
    if (response) {
      console.log('fcmSentToServer');
    }
  } catch (err) {
    console.log('error fcm  api', err);
  }
};

export const sendLoginInfoToServer = (payload) => async (dispatch) => {
  console.log('calling loginInfo api');
  try {
    // const metadata = await codePush.getUpdateMetadata();
    let metadata;
    console.log('1', metadata);
    const tempPayload = {
      //@ts-ignore
      os: Platform.web ? 'web' : Platform.OS === 'android' ? 'android' : 'ios',
      mobile: payload.mobile,
      //@ts-ignore
      appVersion: VersionNumber.appVersion || '0',
      codePushVersion: metadata ? metadata.label : '0',
    };
    console.log('2', tempPayload);
    const response = await Api.post(`addlog`, payload);
    if (response) {
      console.log('LoginInfoSentToServer');
    }
  } catch (err) {
    console.log('error Login Info  api', err);
  }
};
