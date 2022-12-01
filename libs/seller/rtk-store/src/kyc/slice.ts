import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { KycStatusResponse, KycSummary } from './model';

export const KYC_FEATURE_KEY = 'kycData';

export interface KycState {
  kycData: KycStatusResponse;
  kycSummary: KycSummary;
  panImage: any;
}

export const initialKycState: KycState = {
  kycData: {
    id: '',
    createdDate: '',
    updatedDate: '',
    workspaceId: '',
    kycStatus: 'INIT',
    approvedAt: null,
    rejectedAt: null,
    remark: '',
    remarkBy: null,
    kycSteps: [],
  },
  kycSummary: { bankStatus: '', kycStatus: '', invoiceExists: false },
  panImage: undefined,
};

export const kycSlice = createSlice({
  name: KYC_FEATURE_KEY,
  initialState: initialKycState,
  reducers: {
    updateKycData(state, action: PayloadAction<KycStatusResponse>) {
      state.kycData = action.payload;
    },
    updateKycSummary(state, action: PayloadAction<KycSummary>) {
      state.kycSummary = action.payload;
    },
    updatePanImage(state, action: PayloadAction<any>) {
      state.panImage = action.payload;
    },
  },
});

export const kycReducer = kycSlice.reducer;

export const { updateKycData, updateKycSummary, updatePanImage } =
  kycSlice.actions;

export const getKycSliceState = (rootState: RootState): KycState =>
  rootState[KYC_FEATURE_KEY];

export const getKycData = createSelector(
  getKycSliceState,
  (state) => state.kycData
);

export const getKycSummary = createSelector(
  getKycSliceState,
  (state) => state.kycSummary
);

export const getKycStatus = createSelector(
  getKycSliceState,
  (state) => state.kycSummary.kycStatus
);

export const getPanImage = createSelector(
  getKycSliceState,
  (state) => state.panImage
);
