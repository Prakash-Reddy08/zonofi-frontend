import { createEntityAdapter, createSelector, createSlice } from '@reduxjs/toolkit';
import { RootState } from '../../root';
import {progressInvoicesApi} from './api'
export const progressInvoiceAdapter = createEntityAdapter({
  //@ts-ignore
  selectId: (invoice) => invoice?.id,
});
const initialState = progressInvoiceAdapter.getInitialState();
export const E_INVOICES_FEATURE_KEY = 'einvoicesData';
export const progressInvoicesSelectors = progressInvoiceAdapter.getSelectors();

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
          progressInvoiceSlice.caseReducers.uploadFileSuccess(state, action);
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

export const getEInvoicesSliceState = (rootState: RootState) =>
  rootState[E_INVOICES_FEATURE_KEY];

export const getAllProgressInvoices = createSelector(
  getEInvoicesSliceState,
    (state) => {
      const progressInvoices = state.progressInvoices
      return progressInvoicesSelectors.selectAll(progressInvoices)
    }
);
