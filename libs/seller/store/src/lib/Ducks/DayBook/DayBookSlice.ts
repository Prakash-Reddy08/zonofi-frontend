import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../../root/ReduxStore';
import {
  CollectionByTeamMember,
  CollectionReport,
  DueByCustomerReport,
  DueByRoute,
  DueTodayByCustomerSegment,
  CollectionSummaryReport,
  DaybookSummary,
  CustomerLederSummary,
  OutstandingSummaryOfTeamMember,
  OutstandingRouteSummary,
} from './DayBookModel';

const DAYBOOK_STATE_KEY = 'DayBookReports';

export interface DayBookState {
  dueTodayByCustomerSegments: DueTodayByCustomerSegment[];
  dueTodayByCustomerSegmentsLoadingState: boolean;
  todaysCollectionByTeamMember: CollectionByTeamMember;
  todaysCollectionByTeamMemberLoadingState: boolean;
  dueByRoutes: DueByRoute;
  dueByRouteLoadingState: boolean;
  collectionReport: CollectionReport[];
  collectionSummaryReport: CollectionSummaryReport;
  dueByCustomerReport: DueByCustomerReport;
  dueByCustomerReportLoadingState: boolean;
  daybookSummary: DaybookSummary;
  collectionSummaryLoadingState: boolean;
  teamMemberCollectionLoadingState: boolean;
  customerLederSummary: CustomerLederSummary;
  customerLederSummaryLoadingState: boolean;
  outstandingSummaryOfTeamMember: OutstandingSummaryOfTeamMember;
  outstandingSummaryOfTeamMemberLoadingState: boolean;
  outstandingRouteSummary: OutstandingRouteSummary;
  outstandingRouteSummaryLoadingState: boolean;
  outstandingByTeamMember: OutstandingRouteSummary;
  outstandingByTeamMemberLoadingState: boolean;
}

const initialState: DayBookState = {
  dueTodayByCustomerSegments: [],
  dueTodayByCustomerSegmentsLoadingState: false,
  todaysCollectionByTeamMember: null,
  todaysCollectionByTeamMemberLoadingState: false,
  dueByRoutes: null,
  dueByRouteLoadingState: false,
  collectionReport: [],
  collectionSummaryReport: null,
  dueByCustomerReport: null,
  dueByCustomerReportLoadingState: false,
  daybookSummary: null,
  collectionSummaryLoadingState: false,
  teamMemberCollectionLoadingState: false,
  customerLederSummary: null,
  customerLederSummaryLoadingState: false,
  outstandingSummaryOfTeamMember: null,
  outstandingSummaryOfTeamMemberLoadingState: false,
  outstandingRouteSummary: null,
  outstandingRouteSummaryLoadingState: false,
  outstandingByTeamMember: null,
  outstandingByTeamMemberLoadingState: false,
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
      action: PayloadAction<CollectionByTeamMember>
    ) {
      state.todaysCollectionByTeamMember = action.payload;
      state.todaysCollectionByTeamMemberLoadingState = true;
    },
    addDueByRoute(state, action: PayloadAction<DueByRoute>) {
      state.dueByRoutes = action.payload;
      state.dueByRouteLoadingState = true;
    },
    addCollectionReport(state, action: PayloadAction<CollectionReport[]>) {
      state.collectionReport = action.payload;
      state.teamMemberCollectionLoadingState = true;
    },
    addCollectionSummaryReport(
      state,
      action: PayloadAction<CollectionSummaryReport>
    ) {
      state.collectionSummaryReport = action.payload;
      state.collectionSummaryLoadingState = true;
    },
    addDueByCustomerReport(state, action: PayloadAction<DueByCustomerReport>) {
      state.dueByCustomerReport = action.payload;
      state.dueByCustomerReportLoadingState = true;
    },
    addDaybookSummary(state, action: PayloadAction<DaybookSummary>) {
      state.daybookSummary = action.payload;
    },
    addCustomerLederSummary(
      state,
      action: PayloadAction<CustomerLederSummary>
    ) {
      state.customerLederSummary = action.payload;
      state.customerLederSummaryLoadingState = true;
    },
    addOutstandingSummaryOfTeamMember(
      state,
      action: PayloadAction<OutstandingSummaryOfTeamMember>
    ) {
      state.outstandingSummaryOfTeamMember = action.payload;
      state.outstandingSummaryOfTeamMemberLoadingState = true;
    },
    addOutstandingRouteSummary(
      state,
      action: PayloadAction<OutstandingRouteSummary>
    ) {
      state.outstandingRouteSummary = action.payload;
      state.outstandingRouteSummaryLoadingState = true;
    },
    addOutstandingByTeamMember(
      state,
      action: PayloadAction<OutstandingRouteSummary>
    ) {
      state.outstandingByTeamMember = action.payload;
      state.outstandingByTeamMemberLoadingState = true;
    },
  },
});

export const {
  addDueTodayByCustomerSegments,
  addTodaysCollectionByTeamMembers,
  addDueByRoute,
  addCollectionReport,
  addCollectionSummaryReport,
  addDueByCustomerReport,
  addDaybookSummary,
  addCustomerLederSummary,
  addOutstandingSummaryOfTeamMember,
  addOutstandingRouteSummary,
  addOutstandingByTeamMember,
} = dayBookSlice.actions;

export const getDayBookState = createSelector(
  (state: RootState) => state.dayBookData.reports,
  (dayBookState: DayBookState) => {
    return dayBookState;
  }
);

export default dayBookSlice.reducer;
