import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User, UserTokens } from './model';

export const USERAUTH_FEATURE_KEY = 'userAuth';

export interface UserAuthState {
  userData: User;
  isAuthenticated: boolean;
  error?: string;
  token?: string;
  refreshToken?: string;
  otp: string;
  isInvite: boolean;
  userPermissions: string[];
  userRoles: string[];
}

export const initialUserAuthState: UserAuthState = {
  userData: {
    mobile: '',
    firstName: '',
    email: '',
    lastName: '',
    id: '',
    role: '',
    userType: '',
    token: '',
    refreshToken: '',
    isVerified: false,
    integrationToken: '',
    userProfile: '',
    workspaceRoles: [],
    loggedInOnBehalfData: {
      supportUserToken: '',
      supportUserRefereshToken: '',
      isLoggedInOnBehalf: false,
      workspaceId: '',
    },
  },
  isAuthenticated: false,
  otp: '',
  isInvite: false,
  userPermissions: [],
  userRoles: [],
};

export const userSlice = createSlice({
  name: USERAUTH_FEATURE_KEY,
  initialState: initialUserAuthState,
  reducers: {
    updateUser: (state, action: PayloadAction<User>) => {
      state.userData = action.payload;
      state.isAuthenticated = true;
    },
    updateToken: (state, action: PayloadAction<string>) => {
      state.token = action.payload;
      state.userData.token = action.payload;
    },
    updateRefreshToken: (state, action: PayloadAction<string>) => {
      state.refreshToken = action.payload;
      state.userData.refreshToken = action.payload;
    },
    onRefreshToken: (state, action: PayloadAction<UserTokens>) => {
      state.token = action.payload.token;
      state.refreshToken = action.payload.refreshToken;
      state.userData.token = action.payload.token;
      state.userData.refreshToken = action.payload.refreshToken;
    },
    updateOtpValue: (state, action: PayloadAction<string>) => {
      state.otp = action.payload;
    },
    updateUserRoles: (state, action: PayloadAction<string[]>) => {
      state.userRoles = action.payload;
    },
    updateInviteUserType: (state, action: PayloadAction<boolean>) => {
      state.isInvite = action.payload;
    },
    logOut: (state) => {
      return initialUserAuthState;
    },
  },
});

export const {
  updateUser,
  updateToken,
  updateRefreshToken,
  onRefreshToken,
  updateOtpValue,
  updateUserRoles,
  updateInviteUserType,
  logOut,
} = userSlice.actions;
