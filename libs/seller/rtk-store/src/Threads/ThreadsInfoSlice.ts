import { createSlice } from '@reduxjs/toolkit';

let initialState = {
  recentlyViewedThreadId: '',
  totalRecord: 20,
  unreadCount: 0,
};

export const ThreadsInfoSlice = createSlice({
  name: 'threadsInfo',
  initialState,
  reducers: {
    updateRecentlyViewedChannelInThreads(state, action) {
      return { ...state, recentlyViewedThreadId: action.payload };
    },
    updateTotalThreadRecordCount(state, action) {
      return { ...state, totalRecord: action.payload };
    },
    updateTotalThreadUnreadCount(state, action) {
      return { ...state, unreadCount: action.payload };
    },
  },
});

export const {
  updateRecentlyViewedChannelInThreads,
  updateTotalThreadRecordCount,
  updateTotalThreadUnreadCount,
} = ThreadsInfoSlice.actions;

export default ThreadsInfoSlice.reducer;
