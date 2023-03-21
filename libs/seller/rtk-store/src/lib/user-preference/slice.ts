import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import moment from 'moment';
import { RootState } from '../root';
import {
  FilterType,
  SelectedDateFilter,
  SelectedDateFilterType,
} from './model';

const USER_PREFERENCE_FEATURE_KEY = 'userPreference';
const DATE_FORMAT = 'YYYY-MM-DD';

type SelectedDateFilters = { [id: string]: SelectedDateFilter };

interface userPreferenceState {
  selectedDateFilters: SelectedDateFilters;
  dayBookLastRefreshedDateTime: number;
}

export const initialUserPreferenceState: userPreferenceState = {
  selectedDateFilters: {
    [SelectedDateFilterType.PAYMENT]: {
      segment: SelectedDateFilterType.PAYMENT,
      type: FilterType.TODAY,
      startDate: `${moment().format(DATE_FORMAT)} 00:00:00`,
      endDate: `${moment().format(DATE_FORMAT)} 23:59:59`,
    },
    [SelectedDateFilterType.CUSTOMER_LEDGER_SUMMARY]: {
      segment: SelectedDateFilterType.CUSTOMER_LEDGER_SUMMARY,
      type: FilterType.TODAY,
      startDate: `${moment().format(DATE_FORMAT)} 00:00:00`,
      endDate: `${moment().format(DATE_FORMAT)} 23:59:59`,
    },
    [SelectedDateFilterType.CUSTOMER_LEDGER_SUMMARYY]: {
      segment: SelectedDateFilterType.CUSTOMER_LEDGER_SUMMARYY,
      endDate: moment().format('DD/MM/YYYY'),
      startDate: moment().format('DD/MM/YYYY'),
      type: FilterType.TODAY,
    },
    [SelectedDateFilterType.DAYBOOK]: {
      segment: SelectedDateFilterType.DAYBOOK,
      endDate: moment().format('DD/MM/YYYY'),
      startDate: moment().format('DD/MM/YYYY'),
      type: FilterType.TODAY,
    },
    [SelectedDateFilterType.TEAM_MEMBER_COLLECTION]: {
      segment: SelectedDateFilterType.TEAM_MEMBER_COLLECTION,
      endDate: moment().format('DD/MM/YYYY'),
      startDate: moment().format('DD/MM/YYYY'),
      type: FilterType.TODAY,
    },
    [SelectedDateFilterType.DUE_BY_CUSTOMER]: {
      segment: SelectedDateFilterType.DUE_BY_CUSTOMER,
      endDate: moment().format('DD/MM/YYYY'),
      startDate: moment().format('DD/MM/YYYY'),
      type: FilterType.TODAY,
    },
    [SelectedDateFilterType.DUE_BY_ROUTE]: {
      segment: SelectedDateFilterType.DUE_BY_ROUTE,
      endDate: moment().format('DD/MM/YYYY'),
      startDate: moment().format('DD/MM/YYYY'),
      type: FilterType.TODAY,
    },
    [SelectedDateFilterType.TEAM_MEMBER_COLLECTION_SUMMARY]: {
      segment: SelectedDateFilterType.TEAM_MEMBER_COLLECTION_SUMMARY,
      endDate: moment().format('DD/MM/YYYY'),
      startDate: moment().format('DD/MM/YYYY'),
      type: FilterType.TODAY,
    },
    [SelectedDateFilterType.OUTSTANDING_TEAM_MEMBER_SUMMARY]: {
      segment: SelectedDateFilterType.OUTSTANDING_TEAM_MEMBER_SUMMARY,
      endDate: moment().format('DD/MM/YYYY'),
      startDate: moment().format('DD/MM/YYYY'),
      type: FilterType.TODAY,
    },
    [SelectedDateFilterType.OUTSTANDING_ROUTE_SUMMARY]: {
      segment: SelectedDateFilterType.OUTSTANDING_ROUTE_SUMMARY,
      endDate: moment().format('DD/MM/YYYY'),
      startDate: moment().format('DD/MM/YYYY'),
      type: FilterType.TODAY,
    },
    [SelectedDateFilterType.TEAM_MEMBER_OUTSTANDING]: {
      segment: SelectedDateFilterType.TEAM_MEMBER_OUTSTANDING,
      endDate: moment().format('DD/MM/YYYY'),
      startDate: moment().format('DD/MM/YYYY'),
      type: FilterType.TODAY,
    },
    [SelectedDateFilterType.INVOICE]: {
      segment: SelectedDateFilterType.INVOICE,
      endDate: moment().format('DD/MM/YYYY'),
      startDate: moment().format('DD/MM/YYYY'),
      type: FilterType.TODAY,
    },
    [SelectedDateFilterType.SETTLEMENT]: {
      segment: SelectedDateFilterType.SETTLEMENT,
      endDate: moment().format('DD/MM/YYYY'),
      startDate: moment().format('DD/MM/YYYY'),
      type: FilterType.TODAY,
    },
  },
  dayBookLastRefreshedDateTime: 0,
};

export const userPreferenceSlice = createSlice({
  name: USER_PREFERENCE_FEATURE_KEY,
  initialState: initialUserPreferenceState,
  reducers: {
    updateDateFilter(state, action: PayloadAction<SelectedDateFilter>) {
      state.selectedDateFilters[action.payload.segment] = action.payload;
    },
    updateDayBookLastRefreshedDateTime(state, action: PayloadAction<number>) {
      state.dayBookLastRefreshedDateTime = action.payload;
    },
  },
});

export const userPreferenceReducer = userPreferenceSlice.reducer;

export const { updateDateFilter, updateDayBookLastRefreshedDateTime } =
  userPreferenceSlice.actions;

const getUserPreferenceState = (rootState: RootState): userPreferenceState =>
  rootState[USER_PREFERENCE_FEATURE_KEY];

export const getDateFilters = createSelector(
  getUserPreferenceState,
  (state) => state?.selectedDateFilters
);

export const getDayBookLastRefreshedDateTime = createSelector(
  getUserPreferenceState,
  (state) => state.dayBookLastRefreshedDateTime
);
