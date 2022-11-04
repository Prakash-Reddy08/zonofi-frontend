import {
  createEntityAdapter,
  createSlice,
  PayloadAction,
} from '@reduxjs/toolkit';
import { ThreadsPayload } from './Types';

export const threadsAdapter = createEntityAdapter<ThreadsPayload>({
  // Keep the "all IDs" array sorted based on book titles
  selectId: (thread) => thread.id,
});

export const threadsSlice = createSlice({
  name: 'threads',
  initialState: threadsAdapter.getInitialState(),
  reducers: {
    replaceThreads: threadsAdapter.setAll,
    addThreads: threadsAdapter.addOne,
    updateThread: threadsAdapter.upsertOne,
    removeThread: threadsAdapter.removeOne,
    updateThreads: threadsAdapter.upsertMany,
    getThreadsSuccess(state, action: PayloadAction<any>) {
      console.log('state in get  2', state);
      threadsAdapter.upsertMany(state, action.payload.threads);
      console.log('state in get threads success ', state);
      return state;
    },
    getThreadsFailed(state, action: PayloadAction<string>) {
      console.log('in get threadsfailure ', state, action);
    },
  },
});

export const {
  addThreads,
  updateThread,
  updateThreads,
  // getcataloguesFromServer,
  getThreadsSuccess,
  getThreadsFailed,
  removeThread,
  replaceThreads,
} = threadsSlice.actions;

export default threadsSlice.reducer;
