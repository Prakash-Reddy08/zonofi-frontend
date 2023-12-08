import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import _ from 'lodash';
import moment from 'moment';
import { CreateUserResponse, RootState } from '../../lib';
import { userApi } from './api';
import { SendOTPResponse, UserTokens, User, OTPResponse } from './model';

export const USERAUTH_FEATURE_KEY = 'userAuth';

export interface UserAuthState {
  userData: User;
  isAuthenticated: boolean;
  error?: string;
  token?: string;
  refreshToken?: string;
  otp: string;
  emailOtp: string;
  resendOtp: string;
  feedsScreenLastVisitedTime: number;
  lastMessageTimeToken: number;
  fcmToken: string;
  isInvite: boolean;
  userPermissions: any;
}

export const initialUserAuthState: UserAuthState = {
  userData: {
    mobile: '',
    firstName: '',
    lastName: '',
    id: '',
    role: '',
    userType: '',
    token: '',
    refreshToken: '',
    isVerified: false,
    integrationToken: '',
  },
  isAuthenticated: false,
  otp: '',
  emailOtp: '',
  resendOtp: '',
  feedsScreenLastVisitedTime: 0,
  lastMessageTimeToken: 0,
  fcmToken: '',
  isInvite: false,
  userPermissions: {
    notificationsAvailable: false,
  },
};

export const userSlice = createSlice({
  name: USERAUTH_FEATURE_KEY,
  initialState: initialUserAuthState,
  reducers: {
    updateToken(state, action: PayloadAction<string>) {
      state.token = action.payload;
    },
    onAuthSuccess(state, action: PayloadAction<User>) {
      state.userData = action.payload;
      if (action.payload.temptoken) {
        state.token = action.payload.temptoken;
      } else {
        state.token = action.payload.token;
      }
      state.refreshToken = action.payload.refreshToken;
      state.isInvite = false;
    },
    onRefreshToken(state, action: PayloadAction<UserTokens>) {
      state.refreshToken = action.payload.refreshToken;
      state.token = action.payload.token;
    },
    logOut(state) {
      state.isAuthenticated = initialUserAuthState.isAuthenticated;
      state.otp = initialUserAuthState.otp;
      state.token = initialUserAuthState.token;
      state.refreshToken = initialUserAuthState.refreshToken;
      state.userData = initialUserAuthState.userData;
      state.isInvite = initialUserAuthState.isInvite;
      state.fcmToken = initialUserAuthState.fcmToken;
    },
    storeFCMToken(state, action: PayloadAction<string>) {
      state.fcmToken = action.payload;
    },
    onSendOTPSuccess(state, action: PayloadAction<SendOTPResponse>) {
      if (action?.payload?.mobile || action?.payload?.email) {
        state.otp = action?.payload?.mobile?.otp?.toString();
        state.emailOtp = action?.payload?.email?.otp?.toString();

        if (action?.payload?.temptoken) {
          state.token = action.payload.temptoken;
        }
      }
      if (action?.payload?.temptoken) {
        state.token = action?.payload?.temptoken;
      }
    },
    onResendOTPSuccess(state, action: PayloadAction<OTPResponse>) {
      state.resendOtp = action?.payload?.otp?.toString();
    },
    onUserSendOTPSuccess(state, action: PayloadAction<OTPResponse>) {
      state.otp = action?.payload?.otp?.toString();
      state.token = action?.payload?.tempToken;
    },
    authenticate(state) {
      state.isAuthenticated = true;
      state.feedsScreenLastVisitedTime = moment().valueOf();
    },
    updateFeedsScreenLastVisitedTime(state, action: PayloadAction<number>) {
      state.feedsScreenLastVisitedTime = action?.payload;
    },
    updateLastMessageTimeToken(state, action: PayloadAction<number>) {
      state.lastMessageTimeToken = action?.payload;
    },
    addToken(state, action: PayloadAction<string>) {
      state.token = action?.payload;
    },
    updateUser(state, action: PayloadAction<CreateUserResponse | User>) {
      state.userData = { ...state.userData, ...action.payload };
    },
    updateIsInvite(state, action: PayloadAction<boolean>) {
      state.isInvite = action.payload;
    },
    updateNotificationAvailable(state, action: PayloadAction<boolean>) {
      state.userPermissions.notificationsAvailable = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      userApi.endpoints.sendOTP.matchFulfilled,
      (state, action) => {
        userSlice.caseReducers.onSendOTPSuccess(state, action);
      }
    );
    builder.addMatcher(
      userApi.endpoints.resendOTP.matchFulfilled,
      (state, action) => {
        userSlice.caseReducers.onResendOTPSuccess(state, action);
      }
    );
    builder.addMatcher(
      userApi.endpoints.getUser.matchFulfilled,
      (state, action) => {
        userSlice.caseReducers.onAuthSuccess(state, action);
      }
    );
    builder.addMatcher(
      userApi.endpoints.loginOnBehalf.matchFulfilled,
      (state, action) => userSlice.caseReducers.onAuthSuccess(state, action)
    );
    builder.addMatcher(
      userApi.endpoints.regenerateToken.matchFulfilled,
      (state, action) => userSlice.caseReducers.onRefreshToken(state, action)
    );
    builder.addMatcher(
      userApi.endpoints.userSendOtp.matchFulfilled,
      (state, action) => {
        userSlice.caseReducers.onUserSendOTPSuccess(state, action);
      }
    );
  },
});

export const userAuthReducer = userSlice.reducer;

export const {
  onAuthSuccess,
  onRefreshToken,
  logOut,
  authenticate,
  updateFeedsScreenLastVisitedTime,
  updateLastMessageTimeToken,
  storeFCMToken,
  updateToken,
  addToken,
  updateUser,
  updateIsInvite,
  updateNotificationAvailable,
} = userSlice.actions;

export const getUserAuthState = (rootState: RootState): UserAuthState =>
  rootState[USERAUTH_FEATURE_KEY];

export const getToken = createSelector(
  getUserAuthState,
  (state) => state?.token
);

export const getRefreshToken = createSelector(
  getUserAuthState,
  (state) => state.refreshToken
);

export const getUserData = createSelector(
  getUserAuthState,
  (state) => state.userData
);

export const getLastMessageTimeToken = createSelector(
  getUserAuthState,
  (state) => state.lastMessageTimeToken
);

export const getFCMToken = createSelector(
  getUserAuthState,
  (state) => state.fcmToken
);

export const getOtp = createSelector(getUserAuthState, (state) => state.otp);

export const getEmailOtp = createSelector(
  getUserAuthState,
  (state) => state.emailOtp
);

export const getResendOtp = createSelector(
  getUserAuthState,
  (state) => state.resendOtp
);

export const getIsAuthenticated = createSelector(
  getUserAuthState,
  (state) => state.isAuthenticated
);

export const getIsInvite = createSelector(
  getUserAuthState,
  (state) => state.isInvite
);

export const getNotificationAvailable = createSelector(
  getUserAuthState,
  (state) => state?.userPermissions?.notificationsAvailable
);
