import {
  createEntityAdapter,
  createSlice,
  PayloadAction,
} from '@reduxjs/toolkit';
import { MediaPayload } from './Types';

export const mediaAdapter = createEntityAdapter<MediaPayload>({
  // Keep the "all IDs" array sorted based on book titles
  selectId: (media) => media.mediaID,
});

const mediaSlice = createSlice({
  name: 'media',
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
  // getcataloguesFromServer,
  getMediaSuccess,
  getMediaFailed,
} = mediaSlice.actions;

export default mediaSlice.reducer;
