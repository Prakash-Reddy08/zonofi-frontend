import { default as chequeBookData } from './ChequeBookSlice';
import { combineReducers } from '@reduxjs/toolkit';
// export * as chequeBookOperations from './Operations';

export const chequeBookReducer = combineReducers({
  chequeBook: chequeBookData,
});
