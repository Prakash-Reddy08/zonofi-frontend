import { createEntityAdapter, createSlice } from '@reduxjs/toolkit';
import { progressInvoiceSlice } from '../ProgressInvoices/ProgressInvoiceSlice';
import { getProgressInvoiceById } from '../ProgressInvoices/ProgressInvoiceSelectors';

export const InvoiceAdapter = createEntityAdapter({
  // Keep the "all IDs" array sorted based on book titles
  //@ts-ignore
  selectId: (invoices) => invoices?.id,
  // sortComparer: (a, b) =>
  //   b.createdDate.toString().localeCompare(a.createdDate.toString()),
});

const invoiceSlice = createSlice({
  name: 'invoices',
  initialState: InvoiceAdapter.getInitialState(),
  reducers: {
    addInvoice: InvoiceAdapter.addOne,
    addInvoices: InvoiceAdapter.addMany,
    updateInvoice: InvoiceAdapter.upsertOne,
    updateInvoices: InvoiceAdapter.upsertMany,
    removeInvoice: InvoiceAdapter.removeOne,
    removeInvoices: InvoiceAdapter.removeMany,
    getInvoicesSuccess(state, action) {
      console.log('in get invoice success', state, action);
      InvoiceAdapter.setAll(state, action.payload.invoices);
      console.log('state', state);
      return state;
    },
    getInvoicesFailed(state, action) {
      InvoiceAdapter.setAll(state, []);
      console.log('in get invoice failure', state, action);
    },
  },
  extraReducers: {
    //@ts-ignore
    [progressInvoiceSlice.actions.uploadInvoiceSuccess]: (state, action) => {
      const id = action.payload;
      //@ts-ignore
      const invoice = getProgressInvoiceById(id);
      console.log('in invoice add success invoice slice', id, invoice);
      InvoiceAdapter.upsertOne(state, invoice);
      return state;
    },
  },
});

export const {
  addInvoice,
  addInvoices,
  updateInvoice,
  updateInvoices,
  removeInvoice,
  removeInvoices,
  getInvoicesSuccess,
  getInvoicesFailed,
} = invoiceSlice.actions;

export default invoiceSlice.reducer;
