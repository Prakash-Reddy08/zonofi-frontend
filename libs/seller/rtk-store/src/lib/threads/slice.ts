import {
  createEntityAdapter,
  createSlice,
  PayloadAction,
} from '@reduxjs/toolkit';
import { threadsApi } from './api';
import { Thread } from './model';

export const threadsAdapter = createEntityAdapter<Thread>({
  selectId: (thread) => thread?.id,
});

export const threadsSlice = createSlice({
  name: 'threads',
  initialState: threadsAdapter.getInitialState(),
  reducers: {
    replaceThreads: threadsAdapter.setAll,
    //   addThreads: threadsAdapter.addOne,
    addThread: threadsAdapter.addOne,
    //updateThread: threadsAdapter.upsertOne,
    removeThread: threadsAdapter.removeOne,
    updateThreads: threadsAdapter.upsertMany,
    addThreads(state, action: PayloadAction<Thread[]>) {
      threadsAdapter.upsertMany(state, action.payload);
      return state;
    },
    updateThread(state, action: PayloadAction<any>) {
      threadsAdapter.upsertOne(state, action.payload);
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
  addThread,
} = threadsSlice.actions;
