import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import _ from 'lodash';
import moment from 'moment';
import { RootState } from '../root';
import { userApi } from './api';
import { SendOTPResponse, UserTokens, User } from './model';

export const USERAUTH_FEATURE_KEY = 'userAuth';

export interface UserAuthState {
  userData?: User;
  isAuthenticated: boolean;
  error?: string;
  token?: string;
  refreshToken?: string;
  fcmToken: string;
  otp: string;
  feedsScreenLastVisitedTime: number;
  lastMessageTimeToken: number;
  mobileNumber?: string;
}

export const initialUserAuthState: UserAuthState = {
  isAuthenticated: false,
  otp: '',
  feedsScreenLastVisitedTime: 0,
  lastMessageTimeToken: 0,
  mobileNumber: '',
};

export const userSlice = createSlice({
  name: USERAUTH_FEATURE_KEY,
  initialState: initialUserAuthState,
  reducers: {
    onAuthSuccess(state, action: PayloadAction<User>) {
      state.userData = action.payload;
      state.token = action.payload.token;
      state.refreshToken = action.payload.refreshToken;
    },
    onRefreshToken(state, action: PayloadAction<UserTokens>) {
      state.refreshToken = action.payload.refreshToken;
      state.token = action.payload.token;
    },
    logOut(state) {
      state.isAuthenticated = initialUserAuthState.isAuthenticated;
      state.otp = initialUserAuthState.otp;
      state.refreshToken = initialUserAuthState.refreshToken;
      state.userData = initialUserAuthState.userData;
    },
    onSendOTPSuccess(state, action: PayloadAction<SendOTPResponse>) {
      state.otp = action?.payload?.otp?.toString();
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
    storeFCMToken(state, action: PayloadAction<string>) {
      state.fcmToken = action?.payload;
    },
    updateLoginOnBehalf(state, action: PayloadAction<string>) {
      state.mobileNumber = action?.payload;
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
      userApi.endpoints.verifyOTP.matchFulfilled,
      (state, action) => {
        userSlice.caseReducers.onAuthSuccess(state, action);
      }
    );
    builder.addMatcher(
      userApi.endpoints.loginOnBehalf.matchFulfilled,
      (state, action) => {
        userSlice.caseReducers.onAuthSuccess(state, action);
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
  updateLoginOnBehalf,
} = userSlice.actions;

export const getUserAuthState = (rootState: RootState): UserAuthState =>
  rootState[USERAUTH_FEATURE_KEY];

export const getToken = createSelector(
  getUserAuthState,
  (state) => state.token
);
export const getFCMToken = createSelector(
  getUserAuthState,
  (state) => state.fcmToken
);

export const getRefreshToken = createSelector(
  getUserAuthState,
  (state) => state.refreshToken
);

export const getUserData = createSelector(
  getUserAuthState,
  (state) => state.userData
);

export const getIsAuthenticated = createSelector(
  getUserAuthState,
  (state) => state.isAuthenticated
);

export const getFeedsScreenLastVisitedTime = createSelector(
  getUserAuthState,
  (state) => state.feedsScreenLastVisitedTime
);
export const getLastMessageTimeToken = createSelector(
  getUserAuthState,
  (state) => state.lastMessageTimeToken
);
export const getLoginOnBehalfNumber = createSelector(
  getUserAuthState,
  (state) => state.mobileNumber
);

export const getOtp = createSelector(getUserAuthState, (state) => state.otp);
