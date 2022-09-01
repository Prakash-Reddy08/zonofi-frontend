import { createEntityAdapter, createSlice } from '@reduxjs/toolkit';
// import {ProgressInvoice} from '../Types';

export const progressInvoiceAdapter = createEntityAdapter({
  // Keep the "all IDs" array sorted based on book titles
  selectId: (invoice) => invoice.id,
  // sortComparer: (a, b) =>
  //   b.transactionDate.toString().localeCompare(a.transactionDate.toString()),
});

export const progressInvoiceSlice = createSlice({
  name: 'progressInvoices',
  initialState: progressInvoiceAdapter.getInitialState(),
  reducers: {
    addProgressInvoice: progressInvoiceAdapter.addOne,
    addProgressInvoices: progressInvoiceAdapter.addMany,
    updateProgressInvoice: progressInvoiceAdapter.upsertOne,
    updateProgressInvoices: progressInvoiceAdapter.upsertMany,
    setAllProgressInvoices(state, action) {
      console.log('in set invoice', state, action);
      progressInvoiceAdapter.setAll(state, action.payload.invoices);
      console.log('state', state);
      return state;
    },
    uploadFileSuccess(state, action) {
      console.log('in upload invoice success', state, action);
      progressInvoiceAdapter.upsertMany(state, action.payload);
    },
    uploadInvoiceFailed(state, action) {
      console.log('in get invoice failure', state, action);
      const id = action.payload;
      progressInvoiceAdapter.upsertOne(state, { id, status: 'F' });
    },
    deleteAllProgressInvoices(state) {
      progressInvoiceAdapter.removeAll(state);
    },
  },
  // extraReducers: {
  //   [getOrders.fulfilled.type]: (state, action) => {
  //     console.log('in get orders success', state, getOrders.fulfilled);
  //     let {data} = action.payload;
  //     let {orders} = data;
  //     // let userAttributeCounts = data.stats;
  //     // Object.entries(data.stats).forEach(([key, value]) => {
  //     //   userAttributeCounts[key] = value;
  //     // });
  //     // let userAttributes = {
  //     //   userId: response.data.userId,
  //     //   counts: userAttributeCounts,
  //     // };
  //     ordersAdapter.upsertMany(state, data);
  //     console.log('state in geOr');
  //     return state;
  //   },
  //   [getOrders.pending.type]: (state, action) => {
  //     console.log('in get Orders pending', 1);
  //   },
  //   [getOrders.rejected.type]: (state, action) => {
  //     console.log('in get Orders failure', 1);
  //   },
  // },
});

export const {
  addProgressInvoice,
  addProgressInvoices,
  updateProgressInvoice,
  updateProgressInvoices,
  setAllProgressInvoices,
  uploadFileSuccess,
  uploadFileFailed,
  deleteAllProgressInvoices,
  // getInvoicesFailed,
} = progressInvoiceSlice.actions;

export default progressInvoiceSlice.reducer;
