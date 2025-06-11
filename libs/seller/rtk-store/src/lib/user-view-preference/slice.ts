import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { ScreenNameEnums, UserPreferenceDetail } from './model';
import { userViewPreferenceApi } from './api';

const USER_VIEW_PREFERENCE_FEATURE_KEY = 'userViewPreference';

type UserViewPreferenceState = Record<ScreenNameEnums, UserPreferenceDetail>;

export const initialUserViewPreferenceState: UserViewPreferenceState =
  Object.fromEntries(
    Object.values(ScreenNameEnums).map((x) => [x, {}])
  ) as UserViewPreferenceState;

export const userViewPreference = createSlice({
  name: USER_VIEW_PREFERENCE_FEATURE_KEY,
  initialState: initialUserViewPreferenceState,
  reducers: {
    updateUserViewPreferenceByScreenName(
      state,
      action: PayloadAction<{
        screenName: ScreenNameEnums;
        data: UserPreferenceDetail;
      }>
    ) {
      const { screenName, data } = action.payload;
      state[screenName] = { ...state[screenName], ...data };
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      userViewPreferenceApi.endpoints.getUserViewPreference.matchFulfilled,
      (state, action) => {
        const data = action.payload;
        state[data.screenName] = data.preference;
      }
    );
  },
});

export const userViewPreferenceReducer = userViewPreference.reducer;

export const { updateUserViewPreferenceByScreenName } =
  userViewPreference.actions;

const getUserPreferenceState = (
  rootState: RootState
): UserViewPreferenceState => rootState[USER_VIEW_PREFERENCE_FEATURE_KEY];

export const getUserViewPreferenceState = createSelector(
  getUserPreferenceState,
  (state) => state
);
