import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { SellerRootState } from '../root';
import { OfflinePaymentDetails } from './model';

export const PAYMENT_FEATURE_KEY = 'paymentData';

export interface PaymentState {
  qrImage: string;
  paymentRequestId: string;
  offlinePaymentDetails: OfflinePaymentDetails;
  amountPaid: number;
}

export const initialPaymentState: PaymentState = {
  qrImage: '',
  paymentRequestId: '',
  offlinePaymentDetails: {
    paymentDate: '',
    paymentId: '',
  },
  amountPaid: 0,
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
    updateOfflinePaymentDetails(
      state,
      action: PayloadAction<OfflinePaymentDetails>
    ) {
      state.offlinePaymentDetails = action.payload;
    },
    updateAmountPaid(state, action: PayloadAction<number>) {
      state.amountPaid = action.payload;
    },
  },
});

export const paymentReducer = paymentSlice.reducer;

export const {
  addQRImage,
  updatePaymentRequestId,
  updateOfflinePaymentDetails,
  updateAmountPaid,
} = paymentSlice.actions;

export const getPaymentSliceState = (
  rootState: SellerRootState
): PaymentState => rootState[PAYMENT_FEATURE_KEY];

export const getQRCodeBase64 = createSelector(
  getPaymentSliceState,
  (state) => state.qrImage
);

export const getPaymentRequestId = createSelector(
  getPaymentSliceState,
  (state) => state.paymentRequestId
);

export const getOfflinePaymentDetails = createSelector(
  getPaymentSliceState,
  (state) => state.offlinePaymentDetails
);

export const getAmountPaid = createSelector(
  getPaymentSliceState,
  (state) => state.amountPaid
);
