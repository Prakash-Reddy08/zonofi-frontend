import { combineReducers } from '@reduxjs/toolkit';
import { default as customersData } from './customersSlice';
// export * as customerOperations from './Operations';
export * from './customersSlice';
export * from './customersThunk';
export const customersReducer = combineReducers({
  customers: customersData,
});
export * from './Operations';
export * from './customerModel';
