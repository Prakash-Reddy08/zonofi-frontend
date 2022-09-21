import { default as authenticationTokenData } from './AuthenticationTokenSlice';
import { combineReducers } from '@reduxjs/toolkit';
// export * as authenticationTokenOperations from './Operations';

export const authenticationTokenReducer = combineReducers({
  authenticationToken: authenticationTokenData,
});
