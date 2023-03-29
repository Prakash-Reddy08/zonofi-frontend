import { createEntityAdapter, createSlice } from '@reduxjs/toolkit';
import {eInvoicesApi} from './api'

export const InvoiceAdapter = createEntityAdapter({
  //@ts-ignore
  selectId: (invoices) => invoices?.id,
});

const initialState = InvoiceAdapter.getInitialState()

export const eInvoicesSlice = createSlice({
  name: 'invoices',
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
      eInvoicesApi.endpoints.getAuthorizationToken.matchFulfilled,
        (state, action) => {
          const {token, userId} = action.payload
          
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
