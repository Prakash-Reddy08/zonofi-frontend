import { default as downloadsData } from './DownloadsSlice';
import { combineReducers } from '@reduxjs/toolkit';
// export * as downloadsOperations from './Operations';
export { downloadsSlice } from './DownloadsSlice';

export const downloadsReducer = combineReducers({
  downloads: downloadsData,
});
