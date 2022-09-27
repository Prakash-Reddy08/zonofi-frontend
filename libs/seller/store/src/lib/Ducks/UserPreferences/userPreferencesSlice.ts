import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import moment from 'moment-timezone';
import { RootState } from '../../root/ReduxStore';
import { UserPreference, UserPreferenceEnum } from './userPreferencesModel';

const USER_PREFERENCES_STATE_KEY = 'UserPreferences';
export interface UserPreferencesState {
  data: UserPreferences;
  dayBookLastRefreshedDateTime: number;
  homePageLastRefreshedDateTime: number;
}

type UserPreferences = { [id: string]: UserPreference };

const initialState: UserPreferencesState = {
  data: {
    [UserPreferenceEnum.INVOICE]: {
      endDate: moment().endOf('week').format('DD/MM/YYYY'),
      startDate: moment().startOf('week').format('DD/MM/YYYY'),
      type: 'This Week',
    },
    [UserPreferenceEnum.PAYMENT]: {
      endDate: moment().endOf('week').format('DD/MM/YYYY'),
      startDate: moment().startOf('week').format('DD/MM/YYYY'),
      type: 'This Week',
    },
    [UserPreferenceEnum.DAYBOOK]: {
      endDate: moment().format('DD/MM/YYYY'),
      startDate: moment().format('DD/MM/YYYY'),
      type: 'Today',
    },
    [UserPreferenceEnum.HOME]: {
      endDate: moment().endOf('week').format('DD/MM/YYYY'),
      startDate: moment().startOf('week').format('DD/MM/YYYY'),
      type: 'This Week',
    },
  },
  dayBookLastRefreshedDateTime: null,
  homePageLastRefreshedDateTime: null,
};

const userPreferencesSlice = createSlice({
  name: USER_PREFERENCES_STATE_KEY,
  initialState,
  reducers: {
    updateFilterInfo(state, action: PayloadAction<UserPreference>) {
      state.data[action.payload.id] = action.payload;
    },
    updateDayBookLastRefreshedDateTime(state, action: PayloadAction<number>) {
      state.dayBookLastRefreshedDateTime = action.payload;
    },
    updateHomePageLastRefreshedDateTime(state, action: PayloadAction<number>) {
      state.dayBookLastRefreshedDateTime = action.payload;
    },
  },
});

export const getUserPreferencesState = createSelector(
  (state: RootState) => state.userPreferencesData.userPreferences,
  (userPreferencesState: UserPreferencesState) => {
    return userPreferencesState;
  }
);
export const getDayBookLastRefreshedDateTime = createSelector(
  (state: RootState) =>
    state?.userPreferencesData?.userPreferences?.dayBookLastRefreshedDateTime,
  (lastRefreshedDateTime: number) => {
    return lastRefreshedDateTime;
  }
);
export const getHomePageLastRefreshedDateTime = createSelector(
  (state: RootState) =>
    state?.userPreferencesData?.userPreferences?.homePageLastRefreshedDateTime,
  (lastRefreshedDateTime: number) => {
    return lastRefreshedDateTime;
  }
);

export const {
  updateFilterInfo,
  updateDayBookLastRefreshedDateTime,
  updateHomePageLastRefreshedDateTime,
} = userPreferencesSlice.actions;

export default userPreferencesSlice.reducer;
