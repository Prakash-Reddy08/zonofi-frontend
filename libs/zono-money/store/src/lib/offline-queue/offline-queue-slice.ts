import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { OfflineCurrentCustomerMetadata } from './offline-queue-model';
import { RootState } from '../root/root-types';

export const OFFLINE_QUEUE_FEATURE_KEY = 'offlineQueue';

interface OfflineQueueState {
  length: number;
  syncing: boolean;
  error?: string;
  currentCustomer?: OfflineCurrentCustomerMetadata;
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
    updateCurrentCustomer(
      state,
      action: PayloadAction<OfflineCurrentCustomerMetadata>
    ) {
      state.currentCustomer = action.payload;
    },
  },
});

export const offlineQueueReducer = offlineQueueSlice.reducer;

export const {
  setLength,
  syncStart,
  syncSuccess,
  syncError,
  updateCurrentCustomer,
} = offlineQueueSlice.actions;

export const getOfflineQueueState = (rootState: RootState): OfflineQueueState =>
  rootState[OFFLINE_QUEUE_FEATURE_KEY];

export const getCurrentCustomer = createSelector(
  getOfflineQueueState,
  (state) => state.currentCustomer
);

export const getOfflineQueueLength = createSelector(
  getOfflineQueueState,
  (state) => state.length
);
