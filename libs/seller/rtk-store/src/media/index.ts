import { default as mediaData } from './MediaSlice';
import { combineReducers } from '@reduxjs/toolkit';
export * from './Selectors';
export {
  addMediaItem,
  addMediaItems,
  updateMediaItem,
  updateMediaItems,
  replaceMediaItems,
} from './MediaSlice';

export const mediaReducer = combineReducers({
  media: mediaData,
});
