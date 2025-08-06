import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  ScreenOrientationType,
  Workspace,
  UserTokens,
  UserData,
  SendOTPResponse,
  CreateUserResponse,
  UserPermissionsResponse,
  ResendOTPResponse,
} from './userAuth.interface';
import { RootState } from '../root/ReduxStore.store';
import { CatalogueView, configApi } from '../config';
import { userApi } from './userApi';

export const USER_AUTH_FEATURE_KEY = 'userAuth';

/*
 * Update these interfaces according to your requirements.
 */

export interface UserAuthState {
  token: string;
  userData: UserData;
  refreshToken: string;
  catalogPreference: undefined | CatalogueView;
  catologueView: CatalogueView;
  screenOrientation: ScreenOrientationType;
  workspace: Workspace | null;
  workspaces: Workspace[];
  isAuthenticated: boolean;
  otp: string;
  emailOtp: string;
  resendOtp: string;
  userPermissions: string[];
  loginTracked: boolean;
  userRoles: string[];
}

export const initialUserAuthState: UserAuthState = {
  token: '',
  refreshToken: '',
  otp: '',
  emailOtp: '',
  resendOtp: '',
  userPermissions: [],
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
  loginTracked: false,
  catalogPreference: undefined,
  catologueView: CatalogueView.ListView,
  screenOrientation: ScreenOrientationType.PORTRAIT,
  workspace: null,
  isAuthenticated: false,
  userRoles: [],
  workspaces: [],
};

export const userAuthSlice = createSlice({
  name: USER_AUTH_FEATURE_KEY,
  initialState: initialUserAuthState,
  reducers: {
    OnGuestUserAuthenticated(state, action: PayloadAction<string>) {
      state.token = action.payload;
    },
    onRefreshToken(state, action: PayloadAction<UserTokens>) {
      state.refreshToken = action.payload.refreshToken;
      state.token = action.payload.token;
    },
    updateCatalogPreference(
      state,
      action: PayloadAction<CatalogueView | undefined>,
    ) {
      state.catalogPreference = action.payload;
    },
    updateCatalogConfig(state, action: PayloadAction<CatalogueView>) {
      state.catologueView = action.payload;
    },
    updateScreenOrientation(
      state,
      action: PayloadAction<ScreenOrientationType>,
    ) {
      state.screenOrientation = action.payload;
    },
    updateWorkspace(state, action: PayloadAction<Workspace>) {
      state.workspace = action.payload;
    },
    updateWorkspaces(state, action: PayloadAction<Workspace[]>) {
      state.workspaces = action.payload;
    },
    authenticate(state) {
      state.isAuthenticated = true;
    },

    onAuthSuccess(state, action: PayloadAction<UserData>) {
      state.userData = {
        ...action.payload,
        inviteUserType:
          action.payload.inviteUserType ||
          action.payload?.inviteDetails?.userType, // made a workaround for bug in returnsScreen, need to find rootcause
      };
      if (action.payload.temptoken) {
        state.token = action.payload.temptoken;
      } else {
        state.token = action.payload.token;
      }
      state.refreshToken = action.payload.refreshToken;
    },
    onSendOTPSuccess(state, action: PayloadAction<SendOTPResponse>) {
      state.otp = action?.payload?.mobile?.otp?.toString();
      state.emailOtp = action?.payload?.email?.otp?.toString();
    },
    onResendOTPSuccess(state, action: PayloadAction<ResendOTPResponse>) {
      state.otp = action?.payload?.otp?.toString();
      state.resendOtp = action?.payload?.otp?.toString();
    },
    updateOtp(state, action: PayloadAction<string>) {
      state.otp = action.payload;
    },
    updateUser(state, action: PayloadAction<CreateUserResponse | UserData>) {
      state.userData = { ...state.userData, ...action.payload };
    },
    updateUserPermissions(
      state,
      action: PayloadAction<UserPermissionsResponse[]>,
    ) {
      state.userPermissions = action?.payload?.flatMap((item) =>
        item?.permissions?.map((permission) => permission.slug),
      );
    },
    updateUserRoles(state, action: PayloadAction<string[]>) {
      state.userRoles = action.payload;
      state.userData.workspaceRoles = action.payload;
    },
    updateLogInTracked(state, action: PayloadAction<boolean>) {
      state.loginTracked = action.payload;
    },
    logOut(state) {
      state.isAuthenticated = initialUserAuthState.isAuthenticated;
      state.otp = initialUserAuthState.otp;
      state.emailOtp = initialUserAuthState.emailOtp;
      state.token = initialUserAuthState.token;
      state.refreshToken = initialUserAuthState.refreshToken;
      state.userData = initialUserAuthState.userData;
      state.workspace = initialUserAuthState.workspace;
      state.workspaces = initialUserAuthState.workspaces;
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      configApi.endpoints.getConfigDetails.matchFulfilled,
      (state, action) => {
        if (action.payload.config.catalogueView === CatalogueView.ListView) {
          userAuthSlice.caseReducers.updateCatalogPreference(state, {
            payload: undefined,
            type: 'userAuth/updateCatalogPreference',
          });
        }
      },
    );
    builder.addMatcher(
      userApi.endpoints.sendOTP.matchFulfilled,
      (state, action) => {
        userAuthSlice.caseReducers.onSendOTPSuccess(state, action);
      },
    );
    builder.addMatcher(
      userApi.endpoints.resendOTP.matchFulfilled,
      (state, action) => {
        userAuthSlice.caseReducers.onResendOTPSuccess(state, action);
      },
    );
    builder.addMatcher(
      userApi.endpoints.verifyOTP.matchFulfilled,
      (state, action) => {
        userAuthSlice.caseReducers.onAuthSuccess(state, action);
      },
    );
    builder.addMatcher(
      userApi.endpoints.regenerateToken.matchFulfilled,
      (state, action) =>
        userAuthSlice.caseReducers.onRefreshToken(state, action),
    );
    builder.addMatcher(
      userApi.endpoints.getUserPermissions.matchFulfilled,
      (state, action) => {
        userAuthSlice.caseReducers.updateUserPermissions(state, action);
      },
    );
    builder.addMatcher(
      userApi.endpoints.getUser.matchFulfilled,
      (state, action) => {
        userAuthSlice.caseReducers.updateUser(state, action);
      },
    );
  },
});

export const userauthReducer = userAuthSlice.reducer;

export const {
  OnGuestUserAuthenticated,
  updateCatalogPreference,
  updateCatalogConfig,
  updateScreenOrientation,
  updateWorkspace,
  onAuthSuccess,
  authenticate,
  onRefreshToken,
  onSendOTPSuccess,
  updateUser,
  updateLogInTracked,
  updateOtp,
  updateUserRoles,
  updateUserPermissions,
  onResendOTPSuccess,
  logOut,
  updateWorkspaces,
} = userAuthSlice.actions;

export const getUserAuthState = (rootState: RootState): UserAuthState =>
  rootState[USER_AUTH_FEATURE_KEY];

export const getToken = createSelector(
  getUserAuthState,
  (state) => state.token,
);

export const getRefreshToken = createSelector(
  getUserAuthState,
  (state) => state.refreshToken,
);

export const getCatalogPreference = createSelector(
  getUserAuthState,
  (state) => state.catalogPreference,
);

export const getCatalogConfig = createSelector(
  getUserAuthState,
  (state) => state.catologueView,
);

export const getScreenOrientation = createSelector(
  getUserAuthState,
  (state) => state.screenOrientation,
);

export const getWorkspace = createSelector(
  getUserAuthState,
  (state) => state.workspace,
);

export const getWorkspaces = createSelector(
  getUserAuthState,
  (state) => state.workspaces,
);

export const getSellerWorkspaceId = createSelector(
  getUserAuthState,
  (state) => state?.workspace?.id || '',
);

export const getIsAuthenticated = createSelector(
  getUserAuthState,
  (state) => state.isAuthenticated,
);

export const getUserData = createSelector(
  getUserAuthState,
  (state) => state.userData,
);

export const getUserAuthId = createSelector(
  getUserAuthState,
  (state) => state.userData?.id,
);

export const getOtp = createSelector(getUserAuthState, (state) => state.otp);

export const getEmailOtp = createSelector(
  getUserAuthState,
  (state) => state.emailOtp,
);

export const getLogInTracked = createSelector(
  getUserAuthState,
  (state) => state.loginTracked,
);

export const getUserAuthPermissions = createSelector(
  getUserAuthState,
  (state) => state.userPermissions,
);
