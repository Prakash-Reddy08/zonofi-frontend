import { default as usersData } from './UserSlice';
import { combineReducers } from '@reduxjs/toolkit';

// export * as userOperations from './Operations';

export const usersReducer = combineReducers({
  users: usersData,
});
