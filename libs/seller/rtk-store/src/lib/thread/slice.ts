import { PayloadAction, createSelector, createSlice } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { ChannelMetadata } from '@zonofi/shared';

export const THREAD_FEATURE_KEY = 'thread';

export interface ThreadState {
  currentThreadId: string;
  threads: Record<string, ChannelMetadata>;
}

export const initialThreadState: ThreadState = {
  currentThreadId: '',
  threads: {},
};

export const threadSlice = createSlice({
  name: THREAD_FEATURE_KEY,
  initialState: initialThreadState,
  reducers: {
    updateCurrentThread(state, action: PayloadAction<string>) {
      state.currentThreadId = action.payload;
    },
    upsertThread(
      state,
      action: PayloadAction<Record<string, Partial<ChannelMetadata>>>
    ) {
      const threadData = action.payload;
      for (const thId in threadData) {
        const newThread = threadData[thId];
        if (state.threads?.[thId]) {
          const oldThread = state.threads[thId];
          state.threads[thId] = { ...oldThread, ...newThread };
        } else {
          state.threads[thId] = newThread as ChannelMetadata;
        }
      }
    },
    clearAllThreadsData(state) {
      state.currentThreadId = '';
      state.threads = {};
    },
  },
});

export const { updateCurrentThread, upsertThread, clearAllThreadsData } =
  threadSlice.actions;

export const getThreadSliceState = (rootState: RootState): ThreadState =>
  rootState[THREAD_FEATURE_KEY];

export const getCurrentThreadId = createSelector(
  getThreadSliceState,
  (state) => state.currentThreadId
);

export const getAllThreads = createSelector(getThreadSliceState, (state) =>
  Object.values(state.threads || {})
);

export const getCurrentThread = createSelector(
  getThreadSliceState,
  (state) => state.threads[state.currentThreadId]
);
