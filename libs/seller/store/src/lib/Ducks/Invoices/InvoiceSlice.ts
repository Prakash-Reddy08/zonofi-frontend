import {
  createEntityAdapter,
  createSlice,
  PayloadAction,
} from '@reduxjs/toolkit';

import { PaymentInvoices, InvoicesEntity } from './interfaces';

export const adapter = createEntityAdapter<InvoicesEntity>({
  selectId: (invoice) => invoice.id,
});

const InvoiceSlice = createSlice({
  name: 'paymentInvoices',
  initialState: adapter.getInitialState(),
  reducers: {
    addInvoiceItem: adapter.addOne,
    addInvoiceItems: adapter.addMany,
    updateInvoiceItem: adapter.upsertOne,
    updateInvoiceItems: adapter.upsertMany,
    removeInvoiceItem: adapter.removeOne,
    removeInvoiceItems: adapter.removeMany,
    getPaymentInvoiceSuccess(state, action: PayloadAction<PaymentInvoices>) {
      adapter.setAll(state, action.payload.invoices);
      return state;
    },
    getPaymentInvoiceFailed(state, action: PayloadAction<string>) {
      console.log('in get event failure ', state, action);
    },
  },
});

export const {
  getPaymentInvoiceSuccess,
  getPaymentInvoiceFailed,
  addInvoiceItem,
} = InvoiceSlice.actions;

export default InvoiceSlice.reducer;
