import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { userApi } from './api';
import {
  SendOTPResponse,
  User,
  UserPermissionsResponse,
  UserTokens,
} from './model';
import { RootState } from '../root';

export const USERAUTH_FEATURE_KEY = 'userAuth';

export interface UserAuthState {
  userData: User;
  isAuthenticated: boolean;
  token?: string;
  otp: string;
  resendOtp: string;
  userPermissions: string[];
  otpPayloadValue: any;
  selectedErpType: string;
  preference: {
    ipAddress: string | undefined;
    port: string | undefined;
    startDate: string | undefined;
    customerStartDate: string | undefined;
    productStartDate: string | undefined;
    voucherProductStartDate: string | undefined;
    voucherStartDate: string | undefined;
    voucherCustomerStartDate: string | undefined;
    salesOrderDate: string | undefined;
    folderPath: string | undefined;
    salesFolderPath: string | undefined;
    invoicedFolderPath: string | undefined;
    invoicedFolderPathCustom: string | undefined;
    syncType: string | undefined;
    frequency: string | undefined;
    logRotation: number | undefined;
    selectedErpType: string | undefined;
    mappingCompleted: boolean;
    batchSize: number | undefined;
    isSyncMaster: boolean;
    isProductMaster: boolean;
    isVoucherProductMaster: boolean;
    isCustomerMaster: boolean;
    isVoucherCustomerMaster: boolean;
    isSyncVoucher: boolean;
    isInvoicedDocuments: boolean;
    isInvoicedDocumentCustom: boolean;
    isSalesOrder: boolean;
    isSyncCustomer: boolean;
    isSyncProducts: boolean;
    isSyncPriceList: boolean;
    isSyncInvoices: boolean;
    isSyncLedger: boolean;
    isSyncCfa: boolean;
    isSyncDivisions: boolean;
    isSyncTrialBalance: boolean;
    isSyncOrderInbound: boolean;
    isSyncDispatchInbound: boolean;
    isAll: boolean;
    latestAuditLogDate: string | undefined;
    isTallyConnected: boolean;
    customerAlterId: string;
    productAlterId: string;
    voucherProductAlterID: string;
    voucherAlterId: string;
    voucherCustomerAlterId: string;
    companyName: string;
    companyNamePrev: string;
    totalBatches: string;
    uploadedBatches: string;
    taxMapping: any;
  };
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
    isVerified: false,
    refreshToken: '',
    integrationToken: '',
    workspaceId: '',
  },
  isAuthenticated: false,
  otp: '',
  resendOtp: '',
  userPermissions: [],
  otpPayloadValue: {}, // for accept invite cfa case
  selectedErpType: '',
  preference: {
    ipAddress: undefined,
    port: undefined,
    startDate: undefined,
    productStartDate: undefined,
    voucherProductStartDate: undefined,
    customerStartDate: undefined,
    voucherStartDate: undefined,
    voucherCustomerStartDate: undefined,
    salesOrderDate: undefined,
    folderPath: undefined,
    salesFolderPath: undefined,
    invoicedFolderPath: undefined,
    invoicedFolderPathCustom: undefined,
    syncType: 'Manual Sync',
    frequency: undefined,
    logRotation: 15,
    selectedErpType: undefined,
    mappingCompleted: false,
    batchSize: 2000,
    isSyncMaster: true,
    isProductMaster: false,
    isVoucherProductMaster: false,
    isCustomerMaster: false,
    isVoucherCustomerMaster: false,
    isSyncVoucher: false,
    isInvoicedDocuments: false,
    isInvoicedDocumentCustom: false,
    isSyncCustomer: false,
    isSyncProducts: false,
    isSyncPriceList: false,
    isSyncInvoices: false,
    isSyncLedger: false,
    isSyncDivisions: false,
    isSyncTrialBalance: false,
    isSyncOrderInbound: false,
    isSyncDispatchInbound: false,
    isSyncCfa: false,
    isAll: false,
    isSalesOrder: false,
    latestAuditLogDate: undefined,
    isTallyConnected: false,
    customerAlterId: '0',
    productAlterId: '0',
    voucherProductAlterID: '0',
    voucherAlterId: '0',
    voucherCustomerAlterId: '0',
    companyName: '',
    companyNamePrev: '',
    totalBatches: '0',
    uploadedBatches: '0',
    taxMapping: '',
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
      state.userData = {
        ...action.payload,
        inviteUserType:
          action.payload?.inviteUserType ||
          action.payload?.inviteDetails?.userType, // made a workaround for bug in returnsScreen, need to find rootcause
      };
      if (action.payload?.temptoken) {
        state.token = action.payload.temptoken;
      } else {
        state.token = action.payload?.token;
      }
    },
    logOut(state) {
      state.isAuthenticated = initialUserAuthState.isAuthenticated;
      state.otp = initialUserAuthState.otp;
      state.token = initialUserAuthState.token;
      state.userData = initialUserAuthState.userData;
    },
    onSendOTPSuccess(state, action: PayloadAction<SendOTPResponse>) {
      if (action?.payload?.mobile || action?.payload?.email) {
        state.otp = action?.payload?.mobile?.otp?.toString();
        if (action.payload.temptoken) {
          state.token = action.payload.temptoken;
        }
      } else {
        state.otp = action?.payload?.otp?.toString();
        if (action.payload.temptoken) {
          state.token = action.payload.temptoken;
        }
      }
    },
    addToken(state, action: PayloadAction<string>) {
      state.token = action?.payload;
    },
    updateOtp(state, action: PayloadAction<string>) {
      state.otp = action.payload;
    },
    updateOtpValue(state, action: any) {
      state.otpPayloadValue = action.payload;
    },

    updateUserPermissions(
      state,
      action: PayloadAction<UserPermissionsResponse[]>
    ) {
      state.userPermissions = action?.payload?.flatMap((item) =>
        item?.permissions?.map((permission) => permission.slug)
      );
    },

    updateSelectedErpType(state, action: PayloadAction<{ option: string }>) {
      state.selectedErpType = action.payload.option;
    },
    updatePreferences(state, action: PayloadAction<any>) {
      state.preference = action.payload;
    },
    onRefreshToken(state, action: PayloadAction<UserTokens>) {
      state.userData.refreshToken = action.payload.refreshToken;
      state.token = action.payload.token;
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
  },
});

export const userAuthReducer = userSlice.reducer;

export const {
  onAuthSuccess,
  logOut,
  updateToken,
  addToken,
  updateOtpValue,
  updateUserPermissions,
  updateOtp,
  updateSelectedErpType,
  updatePreferences,
  onRefreshToken,
} = userSlice.actions;

export const getUserAuthState = (rootState: RootState): UserAuthState =>
  rootState[USERAUTH_FEATURE_KEY];

export const getToken = createSelector(
  getUserAuthState,
  (state) => state?.token
);

export const getUserData = createSelector(
  getUserAuthState,
  (state) => state.userData
);

export const getOtp = createSelector(getUserAuthState, (state) => state.otp);

export const getIsAuthenticated = createSelector(
  getUserAuthState,
  (state) => state.isAuthenticated
);

// export const getWorkspaceId = createSelector(
//   getUserAuthState,
//   (state) => state.userData.workspaceId
// );

export const getSelectedErpType = createSelector(
  getUserAuthState,
  (state) => state.selectedErpType
);

export const getSettingsPreference = createSelector(
  getUserAuthState,
  (state) => state.preference
);

export const getRefreshToken = createSelector(
  getUserAuthState,
  (state) => state.userData.refreshToken
);
