import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ScreenOrientationType } from './userAuth.interface';
import { RootState } from '../root/ReduxStore.store';
import { CatalogueView, configApi } from '../config';

export const USER_AUTH_FEATURE_KEY = 'userAuth';

/*
 * Update these interfaces according to your requirements.
 */

export interface UserAuthState {
  token: string;
  catalogPreference: undefined | CatalogueView;
  catologueView: CatalogueView;
  screenOrientation: ScreenOrientationType;
}
export const initialUserAuthState: UserAuthState = {
  token: '',
  catalogPreference: undefined,
  catologueView: CatalogueView.ListView,
  screenOrientation: ScreenOrientationType.PORTRAIT,
};

export const userAuthSlice = createSlice({
  name: USER_AUTH_FEATURE_KEY,
  initialState: initialUserAuthState,
  reducers: {
    OnGuestUserAuthenticated(state, action: PayloadAction<string>) {
      state.token = action.payload;
    },
    updateCatalogPreference(
      state,
      action: PayloadAction<CatalogueView | undefined>
    ) {
      state.catalogPreference = action.payload;
    },
    updateCatalogConfig(state, action: PayloadAction<CatalogueView>) {
      state.catologueView = action.payload;
    },
    updateScreenOrientation(
      state,
      action: PayloadAction<ScreenOrientationType>
    ) {
      state.screenOrientation = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      configApi.endpoints.getConfigDetails.matchFulfilled,
      (state, action) => {
        if (action.payload.config.catalogueView === CatalogueView.ListView) {
          userAuthSlice.caseReducers.updateCatalogPreference(state, {
            payload: undefined,
            type: 'userAuth/updateCatalogPreference',
          });
        }
      }
    );
  },
});

export const userauthReducer = userAuthSlice.reducer;

export const {
  OnGuestUserAuthenticated,
  updateCatalogPreference,
  updateCatalogConfig,
  updateScreenOrientation,
} = userAuthSlice.actions;

export const getUserAuthState = (rootState: RootState): UserAuthState =>
  rootState[USER_AUTH_FEATURE_KEY];

export const getToken = createSelector(
  getUserAuthState,
  (state) => state.token
);

export const getCatalogPreference = createSelector(
  getUserAuthState,
  (state) => state.catalogPreference
);

export const getCatalogConfig = createSelector(
  getUserAuthState,
  (state) => state.catologueView
);

export const getScreenOrientation = createSelector(
  getUserAuthState,
  (state) => state.screenOrientation
);
