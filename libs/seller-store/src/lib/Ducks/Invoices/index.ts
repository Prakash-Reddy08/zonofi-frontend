import { default as paymentInvoicesData } from './InvoiceSlice';
import { combineReducers } from '@reduxjs/toolkit';
// export * as paymentInvoiceOperations from './Operations';
export * from './interfaces';
export const paymentInvoicesReducer = combineReducers({
  paymentInvoices: paymentInvoicesData,
});
