import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { SendOtpResponse, userApi, UserTokens } from '.';
import { RootState, UserAuthResponse } from './userAuth.interface';
import _ from 'lodash';
import { AppType } from '@zonofi/zono-money-helpers';

export const USERAUTH_FEATURE_KEY = 'userAuth';

/*
 * Update these interfaces according to your requirements.
 */
export interface UserauthEntity {
  id: number;
}

export interface UserauthState {
  userData: UserAuthResponse;
  isAuthenticated: boolean;
  error: string;
  token: string;
  refreshToken: string;
  otp?: string;
  lastViewedNewInvoiceDate?: string;
  changeRequest?: boolean;
}
export const initialUserauthState: UserauthState = {
  userData: {
    address: '',
    city: '',
    contentType: '',
    email: '',
    firstName: '',
    id: '',
    integrationToken: '',
    isVerified: false,
    lastName: '',
    mobile: '',
    profilePic: '',
    refreshToken: '',
    registeredOn: '',
    role: '',
    subtitle: '',
    systemFirstName: '',
    systemLastName: '',
    token: '',
    userType: '',
    appType: undefined,
  },
  error: '',
  isAuthenticated: false,
  token: '',
  refreshToken: '',
};

export const userAuthSlice = createSlice({
  name: USERAUTH_FEATURE_KEY,
  initialState: initialUserauthState,
  reducers: {
    onAuthSuccess(state, action: PayloadAction<UserAuthResponse>) {
      //@ts-ignore
      state.isAuthenticated = _.isUndefined(action.payload.alertMessage)
        ? true
        : false;
      state.userData = action.payload;
      state.token = action.payload.token;
      state.refreshToken = action.payload.refreshToken;
      state.changeRequest = false;
      state.userData.appType = AppType.ZONOFI;
    },
    onRefreshToken(state, action: PayloadAction<UserTokens>) {
      state.refreshToken = action.payload.refreshToken;
      state.token = action.payload.token;
    },
    logOut(state, action: PayloadAction<void>) {
      // eslint-disable-next-line @typescript-eslint/no-unused-expressions
      state.userData = initialUserauthState.userData;
      state.token = '';
      state.refreshToken = '';
      state.lastViewedNewInvoiceDate = undefined;
      state.isAuthenticated = false;
    },
    saveOtp(state, action: PayloadAction<SendOtpResponse>) {
      state.otp = action?.payload?.otp?.toString();
    },
    updatelastViewedNewInvoiceDate(state, action: PayloadAction<string>) {
      state.lastViewedNewInvoiceDate = action.payload;
    },
    enableChangeRequest(state, action: PayloadAction<void>) {
      state.changeRequest = true;
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      userApi.endpoints.createUser.matchFulfilled,
      (state, action) => {
        userAuthSlice.caseReducers.onAuthSuccess(state, action);
      }
    );
    builder.addMatcher(
      userApi.endpoints.sendOtp.matchFulfilled,
      (state, action) => {
        userAuthSlice.caseReducers.saveOtp(state, action);
      }
    );
  },
});

export const userauthReducer = userAuthSlice.reducer;

export const {
  onAuthSuccess,
  onRefreshToken,
  logOut,
  updatelastViewedNewInvoiceDate,
  enableChangeRequest,
} = userAuthSlice.actions;

export const getUserauthState = (rootState: RootState): UserauthState =>
  rootState[USERAUTH_FEATURE_KEY];

export const getToken = createSelector(
  getUserauthState,
  (state) => state.token
);

export const getRefreshToken = createSelector(
  getUserauthState,
  (state) => state.refreshToken
);

export const getUserData = createSelector(
  getUserauthState,
  (state) => state.userData
);

export const getIsAuthenticated = createSelector(
  getUserauthState,
  (state) => state.isAuthenticated
);
export const getLastViewedNewInvoiceDate = createSelector(
  getUserauthState,
  (state) => state.lastViewedNewInvoiceDate
);
export const getChangeRequest = createSelector(
  getUserauthState,
  (state) => state.changeRequest
);

export const getAppType = createSelector(
  getUserauthState,
  (state) => state.userData.appType
);

export const getOtp = createSelector(getUserauthState, (state) => state.otp);
