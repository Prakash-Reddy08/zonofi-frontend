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
  },
};

export const userPreferenceSlice = createSlice({
  name: USER_PREFERENCE_FEATURE_KEY,
  initialState: initialUserPreferenceState,
  reducers: {
    updateDateFilter(state, action: PayloadAction<SelectedDateFilter>) {
      state.selectedDateFilters[action.payload.segment] = action.payload;
    },
  },
});

export const userPreferenceReducer = userPreferenceSlice.reducer;

export const { updateDateFilter } = userPreferenceSlice.actions;

const getUserPreferenceState = (rootState: RootState): userPreferenceState =>
  rootState[USER_PREFERENCE_FEATURE_KEY];

export const getDateFilters = createSelector(
  getUserPreferenceState,
  (state) => state.selectedDateFilters
);
