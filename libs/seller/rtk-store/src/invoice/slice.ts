import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { Customer } from './model';

export const INVOICE_FEATURE_KEY = 'invoiceData';

export interface InitialState {
  customerInvoiceItem: Customer;
}

export const initialState: InitialState = {
  customerInvoiceItem: {
    sellerWorkspaceId: '',
    inviteId: '',
    companyName: '',
    address: '',
    city: '',
    phone: '',
    email: '',
    outStandingBalance: 0,
    overdueAmount: 0,
    totalDebit: 0,
    totalCredit: 0,
    lastPayment: undefined,
    dueInvoice: undefined,
    openingBalance: undefined,
    closingBalance: 0,
    lastPaidInvoice: undefined,
    invoiceAmount: 0,
    totalInvoices: 0
  }
};

export const invoiceSlice = createSlice({
  name: INVOICE_FEATURE_KEY,
  initialState: initialState,
  reducers: {
    updateCustomerInvoiceItemData(state, action: PayloadAction<Customer>) {
      state.customerInvoiceItem = action.payload;
    }
  }
});

export const invoiceReducer = invoiceSlice.reducer;

export const { updateCustomerInvoiceItemData } = invoiceSlice.actions;

export const getInvoiceSliceState = (rootState: RootState): InitialState =>
  rootState[INVOICE_FEATURE_KEY];

export const getCustomerInvoiceItemData = createSelector(
  getInvoiceSliceState,
  (state) => state.customerInvoiceItem
);
