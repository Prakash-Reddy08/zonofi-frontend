import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { FormValue, ManualTabs, RootState } from '@zonofi/helpers';
import { PaymentSlice } from './payment-model';

export const PAYMENT_FEATURE_KEY = 'paymentData';

export interface PaymentState {
  paymentSlice: PaymentSlice;
  manualPaymentFormValid: boolean;
  manualPaymentForm: FormValue[];
  manualPaymentSelectedTab: ManualTabs;
}
export const initialPaymentState: PaymentState = {
  paymentSlice: {
    qrImage: ''
  },
  manualPaymentFormValid: false,
  manualPaymentSelectedTab: ManualTabs.CASH,
  manualPaymentForm: []
};

export const paymentSlice = createSlice({
  name: PAYMENT_FEATURE_KEY,
  initialState: initialPaymentState,
  reducers: {
    addQRImage(state, action: PayloadAction<string>) {
      state.paymentSlice.qrImage = action.payload;
    },
    updateFormValid(state, action: PayloadAction<boolean>) {
      state.manualPaymentFormValid = action.payload;
    },
    updateManualPaymentForm(state, action: PayloadAction<FormValue[]>) {
      state.manualPaymentForm = action.payload;
    },
    updateManualPaymentSelectedTab(state, action: PayloadAction<ManualTabs>) {
      state.manualPaymentSelectedTab = action.payload;
    }
  }
});

export const paymentReducer = paymentSlice.reducer;

export const {
  addQRImage,
  updateFormValid,
  updateManualPaymentForm,
  updateManualPaymentSelectedTab
} = paymentSlice.actions;

export const getPaymentSliceState = (rootState: RootState): PaymentState =>
  rootState[PAYMENT_FEATURE_KEY];

export const getQRCodeBase64 = createSelector(
  getPaymentSliceState,
  (state) => state.paymentSlice.qrImage
);

export const getManualFormValid = createSelector(
  getPaymentSliceState,
  (state) => state.manualPaymentFormValid
);

export const getManualPaymentForm = createSelector(
  getPaymentSliceState,
  (state) => state.manualPaymentForm
);

export const getManualFormSelectedTab = createSelector(
  getPaymentSliceState,
  (state) => state.manualPaymentSelectedTab
);
