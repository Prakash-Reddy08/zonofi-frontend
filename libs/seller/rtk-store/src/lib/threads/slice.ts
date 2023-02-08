import {
  createEntityAdapter,
  createSlice,
  PayloadAction,
} from '@reduxjs/toolkit';
import { threadsApi } from './api';
import { ThreadsResponse, Threads } from './model';

export const threadsAdapter = createEntityAdapter<Threads>({
  selectId: (thread) => thread.id,
});

export const threadsSlice = createSlice({
  name: 'threads',
  initialState: threadsAdapter.getInitialState(),
  reducers: {
    replaceThreads: threadsAdapter.setAll,
    //   addThreads: threadsAdapter.addOne,
    updateThread: threadsAdapter.upsertOne,
    removeThread: threadsAdapter.removeOne,
    updateThreads: threadsAdapter.upsertMany,
    addThreads(state, action: PayloadAction<ThreadsResponse>) {
      threadsAdapter.upsertMany(state, action.payload.records);
      return state;
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      threadsApi.endpoints.getThreads.matchFulfilled,
      (state, action) => {
        threadsSlice.caseReducers.addThreads(state, action);
      }
    );
  },
});
export const {
  addThreads,
  updateThread,
  updateThreads,
  removeThread,
  replaceThreads,
} = threadsSlice.actions;
