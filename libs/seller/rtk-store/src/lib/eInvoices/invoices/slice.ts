import { createEntityAdapter, createSelector, createSlice } from '@reduxjs/toolkit';
import { eInvoicesApi } from './api'
import { RootState } from '../../root';

export const InvoiceAdapter = createEntityAdapter({
  //@ts-ignore
  selectId: (invoices) => invoices?.id,
});
export const E_INVOICES_FEATURE_KEY = 'einvoicesData';

const initialState = InvoiceAdapter.getInitialState()
export const eInvoicesSelectors = InvoiceAdapter.getSelectors();

export const eInvoicesSlice = createSlice({
  name: 'eInvoices',
  initialState: initialState,
  reducers: {
    addInvoice: InvoiceAdapter.addOne,
    addInvoices: InvoiceAdapter.addMany,
    updateInvoice: InvoiceAdapter.upsertOne,
    updateInvoices: InvoiceAdapter.upsertMany,
    removeInvoice: InvoiceAdapter.removeOne,
    removeInvoices: InvoiceAdapter.removeMany,
    getInvoicesSuccess(state, action) {
      InvoiceAdapter.setAll(state, action.payload.invoices);
      return state;
    },
    getInvoicesFailed(state, action) {
      InvoiceAdapter.setAll(state, []);
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      eInvoicesApi.endpoints.getInvoicesFromServer.matchFulfilled,
        (state, action) => {
          eInvoicesSlice.caseReducers.getInvoicesSuccess(state, action)
        }
    );
    builder.addMatcher(
      eInvoicesApi.endpoints.deleteInvoice.matchFulfilled,
        (state, action) => {
          eInvoicesSlice.caseReducers.removeInvoice(state, action.payload)
        }
    );
    builder.addMatcher(
      eInvoicesApi.endpoints.cancelInvoice.matchFulfilled,
        (state, action) => {
          eInvoicesSlice.caseReducers.updateInvoice(state,{ id: action.payload, status: 'C' })
        }
    );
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
} = eInvoicesSlice.actions;

export const getEInvoicesSliceState = (rootState: RootState) =>
  rootState[E_INVOICES_FEATURE_KEY];

export const getAllInvoices = createSelector(
  getEInvoicesSliceState,
    (state) => {
      const invoices = state.eInvoices
      return eInvoicesSelectors.selectAll(invoices)
    }
);