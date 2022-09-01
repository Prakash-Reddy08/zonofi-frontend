import { default as paymentsTransactionsData } from './PaymentSlice';
import { combineReducers } from '@reduxjs/toolkit';
export * as paymentsOperations from './Operations';

export const paymentReducers = combineReducers({
  paymentsTransactions: paymentsTransactionsData,
});
