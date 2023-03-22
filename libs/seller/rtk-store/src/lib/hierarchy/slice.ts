import {
  createEntityAdapter,
  createSlice,
  PayloadAction,
} from '@reduxjs/toolkit';
import { hierarchyApi } from './api';
import { HierarchyPayload } from './types';

export const hierarchyAdapter = createEntityAdapter<HierarchyPayload>({
  selectId: (hierarchyItem) => hierarchyItem.id,
});

export const hierarchySlice = createSlice({
  name: 'hierarchyItem',
  initialState: hierarchyAdapter.getInitialState(),
  reducers: {
    addHierarchyItem: hierarchyAdapter.addOne,
    addHierarchyItems: hierarchyAdapter.addMany,
    updateHierarchyItem: hierarchyAdapter.upsertOne,
    updateHierarchyItems: hierarchyAdapter.upsertMany,
    getHierarchySuccess(state, action: PayloadAction<any>) {
      hierarchyAdapter.setAll(state, action.payload.hierarchyItems);
      return state;
    },
    getHierarchyFailed(state, action: PayloadAction<string>) {
      console.log('in get hierarchy failure ', state, action);
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      hierarchyApi.endpoints.getHierarchyList.matchFulfilled,
      (state, action) => {
        hierarchySlice.caseReducers.getHierarchySuccess(state, action);
      }
    );
  },
  //   extraReducers: {
  //     // [(getEventsFromServer.pending as unknown) as string]: (state) => {
  //     //   state.isLoading = true;
  //     // },
  //     // [(getEventsFromServer.fulfilled as unknown) as string]: (state, action) => {
  //     //   state.isLoading = false;
  //     //   if (action?.payload) {
  //     //     eventsAdapter.upsertMany(state, action.payload);
  //     //   }
  //     // },
  //     // [(getEventsFromServer.rejected as unknown) as string]: (state) => {
  //     //   state.isLoading = false;
  //     //   AlertMessage('Network failure!', 'Events could not be fetched');
  //     // },
  //   },
});

export const {
  addHierarchyItem,
  getHierarchySuccess,
  getHierarchyFailed,
  updateHierarchyItem,
} = hierarchySlice.actions;

export default hierarchySlice.reducer;
