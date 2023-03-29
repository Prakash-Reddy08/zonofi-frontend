import { createEntityAdapter, createSlice } from '@reduxjs/toolkit';
import {UpdatedInv} from './model'
import {progressInvoicesApi} from './api'
export const progressInvoiceAdapter = createEntityAdapter({
  //@ts-ignore
  selectId: (invoice) => invoice?.id,
});
const initialState = progressInvoiceAdapter.getInitialState();

export const progressInvoiceSlice = createSlice({
  name: 'progressInvoices',
  initialState: initialState,
  reducers: {
    addProgressInvoice: progressInvoiceAdapter.addOne,
    addProgressInvoices: progressInvoiceAdapter.addMany,
    updateProgressInvoice: progressInvoiceAdapter.upsertOne,
    updateProgressInvoices: progressInvoiceAdapter.upsertMany,
    setAllProgressInvoices(state, action) {
      progressInvoiceAdapter.setAll(state, action.payload.invoices);
      return state;
    },
    uploadFileSuccess(state, action) {
      progressInvoiceAdapter.upsertMany(state, action.payload);
    },
    uploadInvoiceFailed(state, action) {
      const id = action.payload;
      progressInvoiceAdapter.upsertOne(state, { id, status: 'F' });
    },
    deleteAllProgressInvoices(state) {
      progressInvoiceAdapter.removeAll(state);
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      progressInvoicesApi.endpoints.uploadInvoices.matchFulfilled,
        (state, action) => {
          const {invoices, onSuccess, file} = action.payload;
          const modifiedInvoices = invoices.map((invoice: any, index: number) => {
            const filename = file.name;
            const updatedInv: UpdatedInv = {
              id: `${filename}_${file.data[index].DocDtls.No}`,
              status: invoice.success ? 'S' : 'F',
            };
            if (!invoice.success) {
              updatedInv['errors'] = invoice.result;
            }
            return updatedInv;
          });
          progressInvoiceSlice.caseReducers.uploadFileSuccess(state, modifiedInvoices);
          onSuccess()
        }
    );
  },
});

export const {
  addProgressInvoice,
  addProgressInvoices,
  updateProgressInvoice,
  updateProgressInvoices,
  setAllProgressInvoices,
  deleteAllProgressInvoices,
  uploadFileSuccess,
  uploadInvoiceFailed,
} = progressInvoiceSlice.actions;

export default progressInvoiceSlice.reducer;

