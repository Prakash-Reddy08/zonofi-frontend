import { PayloadAction, createSelector, createSlice } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { ChannelMetadata } from '@zonofi/shared';

export const THREAD_FEATURE_KEY = 'thread';

export interface ThreadState {
  currentThreadId: string;
  threads: Record<string, ChannelMetadata>;
  isCreateNewThread: boolean;
  tempThreadsData: Record<string, ChannelMetadata>;
  threadListSearchQuery: string;
}

export const initialThreadState: ThreadState = {
  currentThreadId: '',
  threads: {},
  isCreateNewThread: false,
  threadListSearchQuery: '',
  tempThreadsData: {},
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
      state.tempThreadsData = state.threads;
    },
    updateIsCreateNewThread(state, action: PayloadAction<boolean>) {
      state.isCreateNewThread = action.payload;
    },
    clearAllThreadsData(state) {
      state = initialThreadState;
    },
    updateThreadListSearchQuery(state, action: PayloadAction<string>) {
      const keywordToFilter = action.payload;
      const tempThreadsData = state.tempThreadsData;

      // Filter the threads based on the description
      const filteredThreads = Object.keys(tempThreadsData).reduce(
        (result: Record<string, ChannelMetadata>, threadId) => {
          const description = tempThreadsData[threadId]?.description;
          if (
            description &&
            description?.toLowerCase().includes(keywordToFilter.toLowerCase())
          ) {
            result[threadId] = tempThreadsData[threadId];
          }
          return result;
        },
        {}
      );
      state.threads = filteredThreads;
      state.threadListSearchQuery = action.payload;
    },
  },
});

export const {
  updateCurrentThread,
  upsertThread,
  updateIsCreateNewThread,
  clearAllThreadsData,
  updateThreadListSearchQuery,
} = threadSlice.actions;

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

export const getIsCreateNewThread = createSelector(
  getThreadSliceState,
  (state) => state.isCreateNewThread
);

export const getThreadListSearchQuery = createSelector(
  getThreadSliceState,
  (state) => state?.threadListSearchQuery
);
