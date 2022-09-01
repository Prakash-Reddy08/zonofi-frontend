import { createSlice } from '@reduxjs/toolkit';

let initialState = {
  page: 1,
  startRecord: 0,
  endRecord: 0,
  totalRecords: 0,
  unreadCount: 0,
  filterId: '',
};

const ChannelsInfoSlice = createSlice({
  name: 'channelsInfo',
  initialState /*  */,
  reducers: {
    updatePageNumber(state, action) {
      return { ...state, page: (state.page % action.payload) + 1 };
    },
    updatePageNumber2(state, action) {
      return {
        ...state,
        page: state.page - 1 === 0 ? action.payload : state.page - 1,
      };
    },
    updateStartRecord(state, action) {
      return { ...state, startRecord: action.payload };
    },
    updateEndRecord(state, action) {
      return { ...state, endRecord: action.payload };
    },
    updateTotalRecord(state, action) {
      return { ...state, totalRecords: action.payload };
    },
    updateTotalChannelUnreadCount(state, action) {
      return { ...state, unreadCount: action.payload };
    },
    filterCustomerGroupId(state, action) {
      return { ...state, filterId: action.payload };
    },
  },
});

export const {
  updatePageNumber,
  updatePageNumber2,
  updateStartRecord,
  updateEndRecord,
  updateTotalRecord,
  updateTotalChannelUnreadCount,
  filterCustomerGroupId,
} = ChannelsInfoSlice.actions;

export default ChannelsInfoSlice.reducer;
