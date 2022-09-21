import { default as sessionData } from './SessionSlice';
import { combineReducers } from '@reduxjs/toolkit';
// export * as sessionOperations from './Operations';

export const sessionReducer = combineReducers({
  session: sessionData,
});
