import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import _ from 'lodash';
import { userApi } from './api';
import { SendOTPResponse, UserTokens, VerifyOTPResponse } from './model';
import { SellerRootState } from '../root/types';

export const USERAUTH_FEATURE_KEY = 'userAuth';

export interface UserAuthState {
  userData?: VerifyOTPResponse;
  isAuthenticated: boolean;
  error?: string;
  token?: string;
  refreshToken?: string;
  otp: string;
}

export const initialUserAuthState: UserAuthState = {
  isAuthenticated: false,
  otp: ''
};

export const userSlice = createSlice({
  name: USERAUTH_FEATURE_KEY,
  initialState: initialUserAuthState,
  reducers: {
    onAuthSuccess(state, action: PayloadAction<VerifyOTPResponse>) {
      state.isAuthenticated = _.isUndefined(action.payload.alertMessage);
      state.userData = action.payload;
      state.token = action.payload.token;
      state.refreshToken = action.payload.refreshToken;
    },
    onRefreshToken(state, action: PayloadAction<UserTokens>) {
      state.refreshToken = action.payload.refreshToken;
      state.token = action.payload.token;
    },
    logOut(state, action: PayloadAction<void>) {
      state.isAuthenticated = initialUserAuthState.isAuthenticated;
      state.otp = initialUserAuthState.otp;
      state.refreshToken = initialUserAuthState.refreshToken;
      state.userData = initialUserAuthState.userData;
    },
    onSendOTPSuccess(state, action: PayloadAction<SendOTPResponse>) {
      state.otp = action?.payload?.otp?.toString();
    }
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
  }
});

export const userAuthReducer = userSlice.reducer;

export const { onAuthSuccess, onRefreshToken, logOut } = userSlice.actions;

export const getUserAuthState = (rootState: SellerRootState): UserAuthState =>
  rootState[USERAUTH_FEATURE_KEY];

export const getToken = createSelector(
  getUserAuthState,
  (state) => state.token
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

export const getWorkspaceId = createSelector(
  getUserAuthState,
  (state) => state.userData?.workspace?.id
);

export const getOtp = createSelector(getUserAuthState, (state) => state.otp);
