import { invoices } from './Invoices';
import { progressInvoices } from './ProgressInvoices';
import { combineReducers } from '@reduxjs/toolkit';
// export * as invoicesOperations from './Operations';

export const invoicesReducer = combineReducers({
  invoices,
  progressInvoices,
});
