import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { Customer, UnpaidInvoiceItem } from './model';

export const INVOICE_FEATURE_KEY = 'invoiceData';

export interface InitialState {
  customerInvoiceItem: Customer;
  unpaidInvoiceItems: UnpaidInvoiceItem[];
  amountToPay: number;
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
  },
  unpaidInvoiceItems: [],
  amountToPay: 0
};

export const invoiceSlice = createSlice({
  name: INVOICE_FEATURE_KEY,
  initialState: initialState,
  reducers: {
    updateCustomerInvoiceItemData(state, action: PayloadAction<Customer>) {
      state.customerInvoiceItem = action.payload;
    },
    updateUnpaidInvoiceItems(
      state,
      action: PayloadAction<UnpaidInvoiceItem[]>
    ) {
      state.unpaidInvoiceItems = action.payload;
    },
    updateAmountToPay(state, action: PayloadAction<number>) {
      state.amountToPay = action.payload;
    }
  }
});

export const invoiceReducer = invoiceSlice.reducer;

export const {
  updateCustomerInvoiceItemData,
  updateAmountToPay,
  updateUnpaidInvoiceItems
} = invoiceSlice.actions;

export const getInvoiceSliceState = (rootState: RootState): InitialState =>
  rootState[INVOICE_FEATURE_KEY];

export const getCustomerInvoiceItemData = createSelector(
  getInvoiceSliceState,
  (state) => state.customerInvoiceItem
);

export const getUnpaidInvoicesItems = createSelector(
  getInvoiceSliceState,
  (state) => state.unpaidInvoiceItems
);

export const getAmountToPay = createSelector(
  getInvoiceSliceState,
  (state) => state.amountToPay
);
