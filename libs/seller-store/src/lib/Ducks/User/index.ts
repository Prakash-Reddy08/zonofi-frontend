import { default as users } from './UserSlice';
import { combineReducers } from '@reduxjs/toolkit';
export * from './Types';
// export * as userOperations from './Operations';

export * from './model';
export const usersReducer = combineReducers({
  users,
});
