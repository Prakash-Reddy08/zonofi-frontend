import { createAsyncThunk } from '@reduxjs/toolkit';
import {
  updateUser,
  onVerifyOTPSuccess,
  onVerifyOTPFailed,
  onLoginBehalfSuccess,
} from './UserSlice';
import { Api } from '../../Middlewares';
import { workspacesOperations } from '../Workspaces';
import { invitesOperations } from '../Invites';
import { AlertMessage } from '@zonofi/shared';
import { pubnubOperations } from '../Pubnub';
import { getUser } from './Selectors';
import {
  createUUID,
  NavigationService,
  bugsnagService,
  localStorage,
} from '@zonofi/seller-utilities';
import {
  pubnub,
  removeChannelsForPushNotifications,
} from '../../Pubnub/PubnubService';
import { sessionOperations } from '../Session';
import { authenticationTokenOperations } from '../AuthenticationToken';

export const onSendOTP = createAsyncThunk(
  'users/onSendOTP',
  //@ts-ignore
  async ({ mobile, loginType }) => {
    try {
      const response = await Api.post('sendotp', { mobile, loginType });
      return response;
    } catch (err) {
      bugsnagService.notify({ error: 'Error in sending otp' });
      return err;
    }
  }
);

export const getDetailsFromGST = createAsyncThunk(
  'users/getDetailsFromGST',
  //@ts-ignore
  async ({ gst }) => {
    try {
      const response = await Api.get(`/gst/${gst}`);
      return response;
    } catch (err) {
      bugsnagService.notify({ error: 'Error in getting gst details' });
      return err;
    }
  }
);

// export const onVerifyOTP = createAsyncThunk(
//   'users/onVerifyOTP',
//   async ({mobile, otp}) => {
//     const response = await Api.post('verifyotp', {mobile, otp});
//     return response;
//   },
// );

export const onVerifyOTP = (payload) => async (dispatch) => {
  const { mobile, otp } = payload;
  try {
    const response = await Api.post('verifyotp', { mobile, otp });
    console.log(
      '298436983269482',
      response.data,
      response.data?.loginAttemptsLeftmessage
    );
    if (
      response?.status === 200 &&
      !response.data?.loginAttemptsLeftmessage &&
      !response.data?.message
    ) {
      console.log('response', response.data?.loginAttemptsLeftmessage);
      dispatch(onSuccessOtp(response?.data));
    } else {
      dispatch(onVerifyOTPFailed(response.data));
    }
    return response;
  } catch (error) {
    if (error.response.status !== 401) {
      const errorMessage = error.response.data.error.message;
      AlertMessage('ERROR', errorMessage);
      bugsnagService.notify({ error: 'Error in verifying otp' });
      console.log('error in verify OTP', error);
      return error;
    }
  }
};

export const onSuccessOtp =
  (response, isLoginOnBehalf = false) =>
  async (dispatch) => {
    console.log('onSuccessOtp', response);
    const token = response.token;
    const refreshToken = response.refreshToken;
    let mediaItem = {};
    let user = {
      ...response,
    };
    console.log('User ', user);
    if (response?.contentType) {
      mediaItem = {
        mediaID: createUUID(),
        channelID: '',
        userID: response.id,
        mimeType: response.contentType,
        contentUrl: `${response.id}.${response.contentType.split('/')[1]}`,
        contentType: 'image',
        isLoading: false,
        localPath: '',
        storageStatus: 'P',
        messageID: '',
      };
      user.avatar = mediaItem;
    }
    if (token) {
      await dispatch(
        authenticationTokenOperations.writeAuthenticationTokenData({
          param: 'token',
          value: token,
        })
      );
      await dispatch(
        authenticationTokenOperations.writeAuthenticationTokenData({
          param: 'refreshToken',
          value: refreshToken,
        })
      );
      await dispatch(
        workspacesOperations.getWorkspacesFromServer({
          userId: user.id,
        })
      );
      //@ts-ignore
      const workspaceIds = workspacesOperations.getAllWorkspaceIds();
      if (workspaceIds.length) {
        user = { ...user, workspaceId: workspaceIds[0] };
      }
      if (isLoginOnBehalf) {
        await dispatch(
          authenticationTokenOperations.writeAuthenticationTokenData({
            param: 'role',
            value: 'support',
          })
        );
        await dispatch(onLoginBehalfSuccess(user));
      } else {
        await dispatch(onVerifyOTPSuccess(user));
      }
      dispatch(invitesOperations.getReceivedPrincipalInvite());

      if (user.id) {
        dispatch(
          invitesOperations.getRecievedTeamInvites({
            userId: user.id,
            workspaceId: user.workspaceId,
          })
        );
      }

      dispatch(
        sessionOperations.writeSessionData({
          param: 'isOnBoarding',
          value: false,
        })
      );
    }
  };
export const updateUserToServer = (payload) => async (dispatch) => {
  const { userObj } = payload;
  try {
    console.log('updateUserToServer', payload);
    const response = await Api.put('users', userObj);
    console.log('updateUserToServer response', response);
    if (response?.status === 200) {
      const user = {
        ...response.data,
      };
      let mediaItem = {};
      if (response.data?.contentType) {
        mediaItem = {
          mediaID: createUUID(),
          channelID: '',
          userID: response.data.id,
          mimeType: userObj.contentType,
          contentUrl: `${response.data.id}.${
            userObj.contentType.split('/')[1]
          }`,
          contentType: 'image',
          isLoading: false,
          localPath: '',
          storageStatus: 'P',
          messageID: '',
        };
        user.avatar = mediaItem;
      }
      dispatch(updateUser(user));

      if (payload.successCallBack) payload.successCallBack();
      return response;
    } else {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      console.log('error');
      // ToastAndroid.showWithGravityAndOffset(
      //   'Error updating location.',
      //   ToastAndroid.LONG,
      //   ToastAndroid.BOTTOM,
      //   0,
      //   150,
      // );
    }
    // Analytics.track('otp_verified', {mobile: payload.mobile});
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in updating user' });
      console.log('user updte', err);
      // ToastAndroid.showWithGravityAndOffset(
      //   'Error updating location.',
      //   ToastAndroid.LONG,
      //   ToastAndroid.BOTTOM,
      //   0,
      //   150,
      // );
      return err;
    }
  }
};

export const getUserFromServer = (payload) => async (dispatch) => {
  try {
    const response = await Api.get('users/me', payload);
    console.log('I was in getUserFromServer', response.data[0]);
    if (response?.data?.[0]) {
      dispatch(updateUser(response?.data?.[0]));
    }
    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in getting users from server' });
      console.log(err);
      return err;
    }
  }
};

export const logout =
  (payload = '') =>
  async (dispatch) => {
    try {
      console.log('logout1', payload);
      const user = await getUser();
      const authenticationToken =
        await authenticationTokenOperations.getAllTokens();
      let response = {};
      const isSupportUser = authenticationToken?.role === 'support';
      if (!isSupportUser && authenticationToken?.token) {
        response = await Api.put('logout', {
          //@ts-ignore
          userId: user?.id ?? payload.userId,
        });
        console.log('logout response', response);
      }
      //@ts-ignore
      if (response?.status === 200 || isSupportUser) {
        const fcmToken = await localStorage.getItem('fcmToken');

        if (fcmToken) {
          await removeChannelsForPushNotifications(fcmToken);
        }

        await dispatch({ type: 'logout', payload: [] });

        await NavigationService.Logout();
        pubnub.unsubscribeAll();
      }
    } catch (err) {
      console.log(err);
    }
  };

export const updateLastMessageTimetoken = (payload) => async (dispatch) => {
  try {
    const { token } = payload;
    const user = getUser();
    console.log('in update user time token', token);
    if (!user.lastMessageTimetoken || user.lastMessageTimetoken < token) {
      console.log('in update user time token 1', token);
      const data = {
        id: user.id,
        lastMessageTimetoken: token,
      };
      //@ts-ignore
      dispatch(updateUser(data));
      if (payload.updatePubnub) {
        dispatch(pubnubOperations.updateLastMessageTimetoken({ token }));
      }
    }
  } catch (err) {
    bugsnagService.notify({ error: 'Error in updating last msg time token' });
    console.log(err);
    return err;
  }
};

export const onLoginOnBehalf = (payload) => async (dispatch) => {
  const mobile = payload;
  try {
    const response = await Api.post('user/generateTokenonBehalf', {
      mobile: mobile,
    });
    if (response?.status === 200) {
      await dispatch(onSuccessOtp(response?.data, true));
    }
    return response;
  } catch (error) {
    console.log('Login on behalf', error);
    if (error.response.status !== 401) {
      const errorMessage = error.response.data.error.message;
      AlertMessage('ERROR', errorMessage);
      bugsnagService.notify({ error: 'Error in login on behalf' });
      return error;
    }
  }
};
