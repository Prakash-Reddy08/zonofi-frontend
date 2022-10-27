import { combineReducers } from '@reduxjs/toolkit';
import { default as receivePaymentsData } from './receivePaymentsSlice';
export * as receivePaymentsOperations from './Operations';
export * from './receivePaymentsSlice';
export * from './receivePaymentsThunk';
export const receivePaymentsReducer = combineReducers({
  receivePayments: receivePaymentsData,
});
export * from './Operations';
export * from './receivePaymentsModel';
