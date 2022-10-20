import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import _ from 'lodash';
import { CustomersEntity } from './model';
import { SellerRootState } from '../root';

export const INVOICE_FEATURE_KEY = 'invoiceData';

export interface InvoiceState {
  customerInfo: CustomersEntity | undefined;
}

export const initialInvoiceState: InvoiceState = {
  customerInfo: undefined,
};

export const invoiceSlice = createSlice({
  name: INVOICE_FEATURE_KEY,
  initialState: initialInvoiceState,
  reducers: {
    selectCustomerInfo(state, action: PayloadAction<CustomersEntity>) {
      state.customerInfo = action.payload;
    },
  },
});

export const invoiceReducer = invoiceSlice.reducer;

export const { selectCustomerInfo } = invoiceSlice.actions;

export const getPaymentState = (rootState: SellerRootState): InvoiceState =>
  rootState[INVOICE_FEATURE_KEY];

export const getSelectedCustomerInfo = createSelector(
  getPaymentState,
  (state) => state.customerInfo
);
