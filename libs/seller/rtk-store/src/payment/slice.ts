import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PaymentMode } from './model';
import { RootState } from '../root';
import { FormValue } from '@zonofi/shared';

export const PAYMENT_FEATURE_KEY = 'paymentData';

export interface PaymentState {
  qrImage: string;
  paymentRequestId: string;
  paymentMode?: PaymentMode;
  amountPaid: number;
  paymentDate?: Date;
  manualPaymentFormValid: boolean;
  manualPaymentForm: FormValue[];
}

export const initialPaymentState: PaymentState = {
  qrImage: '',
  paymentRequestId: '',
  amountPaid: 0,
  paymentDate: new Date(),
  manualPaymentFormValid: false,
  manualPaymentForm: [],
};

export const paymentSlice = createSlice({
  name: PAYMENT_FEATURE_KEY,
  initialState: initialPaymentState,
  reducers: {
    addQRImage(state, action: PayloadAction<string>) {
      state.qrImage = action.payload;
    },
    updatePaymentRequestId(state, action: PayloadAction<string>) {
      state.paymentRequestId = action.payload;
    },
    updatePaymentMode(state, action: PayloadAction<PaymentMode>) {
      state.paymentMode = action.payload;
    },
    updatePaymentDate(state, action: PayloadAction<Date>) {
      state.paymentDate = action.payload;
    },
    updateFormValid(state, action: PayloadAction<boolean>) {
      state.manualPaymentFormValid = action.payload;
    },
    updateManualPaymentForm(state, action: PayloadAction<FormValue[]>) {
      state.manualPaymentForm = action.payload;
    },
  },
});

export const paymentReducer = paymentSlice.reducer;

export const {
  addQRImage,
  updatePaymentRequestId,
  updatePaymentMode,
  updatePaymentDate,
  updateFormValid,
  updateManualPaymentForm,
} = paymentSlice.actions;

export const getPaymentSliceState = (rootState: RootState): PaymentState =>
  rootState[PAYMENT_FEATURE_KEY];

export const getQRCodeBase64 = createSelector(
  getPaymentSliceState,
  (state) => state.qrImage
);

export const getPaymentRequestId = createSelector(
  getPaymentSliceState,
  (state) => state.paymentRequestId
);

export const getPaymentMode = createSelector(
  getPaymentSliceState,
  (state) => state.paymentMode
);
export const getPaymentDate = createSelector(
  getPaymentSliceState,
  (state) => state.paymentDate
);

export const getManualFormValid = createSelector(
  getPaymentSliceState,
  (state) => state.manualPaymentFormValid
);

export const getManualPaymentForm = createSelector(
  getPaymentSliceState,
  (state) => state.manualPaymentForm
);
