import { default as mediaData } from './MediaSlice';
import { combineReducers } from '@reduxjs/toolkit';
// export * as mediaOperations from './Operations';

export const mediaReducer = combineReducers({
  media: mediaData,
});
