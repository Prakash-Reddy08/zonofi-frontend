import {default as invoices} from './Invoices/InvoiceSlice';
import {default as progressInvoices} from './ProgressInvoices/ProgressInvoiceSlice';
import {combineReducers} from '@reduxjs/toolkit';
export * as invoicesOperations from './Operations';

export const invoicesReducer = combineReducers({
  invoices,
  progressInvoices,
});
