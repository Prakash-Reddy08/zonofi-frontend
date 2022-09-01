import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../../root/ReduxStore';
import {
  CollectionByTeamMember,
  DueByRoute,
  DueTodayByCustomerSegment,
} from './DayBookModel';

const DAYBOOK_STATE_KEY = 'DayBookReports';

export interface DayBookState {
  dueTodayByCustomerSegments: DueTodayByCustomerSegment[];
  dueTodayByCustomerSegmentsLoadingState: boolean;
  todaysCollectionByTeamMember: CollectionByTeamMember[];
  todaysCollectionByTeamMemberLoadingState: boolean;
  dueByRoutes: DueByRoute[];
  dueByRouteLoadingState: boolean;
}

const initialState: DayBookState = {
  dueTodayByCustomerSegments: [],
  dueTodayByCustomerSegmentsLoadingState: false,
  todaysCollectionByTeamMember: [],
  todaysCollectionByTeamMemberLoadingState: false,
  dueByRoutes: [],
  dueByRouteLoadingState: false,
};

const dayBookSlice = createSlice({
  name: DAYBOOK_STATE_KEY,
  initialState,
  reducers: {
    addDueTodayByCustomerSegments(
      state,
      action: PayloadAction<DueTodayByCustomerSegment[]>
    ) {
      state.dueTodayByCustomerSegments = action.payload;
      state.dueTodayByCustomerSegmentsLoadingState = true;
    },
    addTodaysCollectionByTeamMembers(
      state,
      action: PayloadAction<CollectionByTeamMember[]>
    ) {
      state.todaysCollectionByTeamMember = action.payload;
      state.todaysCollectionByTeamMemberLoadingState = true;
    },
    addDueByRoute(state, action: PayloadAction<DueByRoute[]>) {
      state.dueByRoutes = action.payload;
      state.dueByRouteLoadingState = true;
    },
  },
});

export const {
  addDueTodayByCustomerSegments,
  addTodaysCollectionByTeamMembers,
  addDueByRoute,
} = dayBookSlice.actions;

export const getDayBookState = createSelector(
  (state: RootState) => state.dayBookData.reports,
  (dayBookState: DayBookState) => {
    return dayBookState;
  }
);

export default dayBookSlice.reducer;
