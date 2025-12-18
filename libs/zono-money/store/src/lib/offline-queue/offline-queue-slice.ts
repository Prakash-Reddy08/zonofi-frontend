import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export const OFFLINE_QUEUE_FEATURE_KEY = 'offlineQueue';

interface OfflineQueueState {
  length: number;
  syncing: boolean;
  error?: string;
}

const initialState: OfflineQueueState = {
  length: 0,
  syncing: false,
};

export const offlineQueueSlice = createSlice({
  name: 'offlineQueue',
  initialState,
  reducers: {
    setLength(state, action: PayloadAction<number>) {
      state.length = action.payload;
    },
    syncStart(state) {
      state.syncing = true;
      state.error = undefined;
    },
    syncSuccess(state) {
      state.syncing = false;
    },
    syncError(state, action: PayloadAction<string>) {
      state.syncing = false;
      state.error = action.payload;
    },
  },
});

export const { setLength, syncStart, syncSuccess, syncError } =
  offlineQueueSlice.actions;

export default offlineQueueSlice.reducer;
