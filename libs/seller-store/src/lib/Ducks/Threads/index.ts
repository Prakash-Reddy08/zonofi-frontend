import { default as threads } from './ThreadsSlice';
import { default as threadsInfo } from './ThreadsInfoSlice';

import { combineReducers } from '@reduxjs/toolkit';
// export * as threadOperations from './Operations';
export * from './Selectors';
export const threadsReducer = combineReducers({
  threads: threads,
  threadsInfo: threadsInfo,
});
