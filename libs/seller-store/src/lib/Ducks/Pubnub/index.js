import { default as pubnubData } from './PubnubSlice';
import { combineReducers } from '@reduxjs/toolkit';
// export * as pubnubOperations from './Operations';

export const pubnubReducer = combineReducers({
  pubnub: pubnubData,
});
