import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { SchemeActionButtons, SchemeTypes } from '@zonofi/shared';
import { RootState } from '../root';
import { CreateBuyXGetYRequest } from './model';

export const SCHEMES_FEATURE_KEY = 'schemesData';

export interface SchemesState {
  selectedScheme: SchemeTypes;
  selectedTab: SchemeActionButtons;
  buyXGetYInput: CreateBuyXGetYRequest;
}

export const initialSchemesState: SchemesState = {
  selectedScheme: SchemeTypes.BUYXGETY,
  selectedTab: SchemeActionButtons.RULEINFO,
  buyXGetYInput: {
    name: '',
    enabled: false,
    startsAt: '',
    endsAt: '',
    SkusX: [],
    SkusY: [],
    qtyX: '',
    qtyY: '',
  },
};

export const schemesSlice = createSlice({
  name: SCHEMES_FEATURE_KEY,
  initialState: initialSchemesState,
  reducers: {
    updateSelectedScheme(state, action: PayloadAction<SchemeTypes>) {
      state.selectedScheme = action.payload;
    },
    updateSelectedTab(state, action: PayloadAction<SchemeActionButtons>) {
      state.selectedTab = action.payload;
    },
    updateBuyXGetYInputs(state, action: PayloadAction<CreateBuyXGetYRequest>) {
      state.buyXGetYInput = action.payload;
    },
  },
});

export const schemeReducer = schemesSlice.reducer;

export const { updateSelectedScheme, updateSelectedTab, updateBuyXGetYInputs } =
  schemesSlice.actions;

export const getSchemesSliceState = (rootState: RootState): SchemesState =>
  rootState[SCHEMES_FEATURE_KEY];

export const getSelectedScheme = createSelector(
  getSchemesSliceState,
  (state) => state.selectedScheme
);

export const getSelectedTab = createSelector(
  getSchemesSliceState,
  (state) => state.selectedTab
);

export const getBuyXGetYInputs = createSelector(
  getSchemesSliceState,
  (state) => state.buyXGetYInput
);
