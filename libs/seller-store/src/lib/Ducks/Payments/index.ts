import { default as paymentsTransactionsData } from './PaymentSlice';
import { combineReducers } from '@reduxjs/toolkit';
// export * as paymentsOperations from './Operations';
export * from './interfaces';
export const paymentReducers = combineReducers({
  paymentsTransactions: paymentsTransactionsData,
});
