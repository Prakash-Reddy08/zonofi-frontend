import {
  createEntityAdapter,
  createSlice,
  PayloadAction,
} from '@reduxjs/toolkit';
import { Media } from './model';

export const mediaAdapter = createEntityAdapter<Media>({
  // Keep the "all IDs" array sorted based on book titles
  selectId: (media) => media.mediaID,
});

export const mediaSlice = createSlice({
  name: 'mediaData',
  initialState: mediaAdapter.getInitialState(),
  reducers: {
    addMediaItem: mediaAdapter.addOne,
    addMediaItems: mediaAdapter.addMany,
    updateMediaItem: mediaAdapter.upsertOne,
    updateMediaItems: mediaAdapter.upsertMany,
    replaceMediaItems: mediaAdapter.setAll,
    getMediaSuccess(state, action: PayloadAction<any>) {
      mediaAdapter.upsertMany(state, action.payload.media);
      console.log('state in get media success', state);
      return state;
    },
    getMediaFailed(state, action: PayloadAction<string>) {
      console.log('in get media failure ', state, action);
    },
  },
});

export const {
  addMediaItem,
  addMediaItems,
  updateMediaItem,
  updateMediaItems,
  replaceMediaItems,
  getMediaSuccess,
  getMediaFailed,
} = mediaSlice.actions;

export default mediaSlice.reducer;
