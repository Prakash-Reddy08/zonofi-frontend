import { PayloadAction, createSelector, createSlice } from '@reduxjs/toolkit';
import { isEmpty, isArray } from 'lodash';
import { RootState } from '../root';
import { ProductVariants } from '../products';

export interface campaignState {
  selectedIds: number[];
  campaignProducts: ProductVariants[];
  headerSteps: { id: number; label: string }[];
}

export const initialcampaignState: campaignState = {
  selectedIds: [],
  campaignProducts: [],
  headerSteps: [],
};

const CAMPAIGN_FEATURE_KEY = 'campaign';

export const campaignSlice = createSlice({
  name: CAMPAIGN_FEATURE_KEY,
  initialState: initialcampaignState,
  reducers: {
    updateSelectedIds(state, action: PayloadAction<number | number[]>) {
      if (isArray(action.payload)) {
        state.selectedIds = action.payload;
      } else {
        const idIndex = state.selectedIds.indexOf(action.payload);
        if (idIndex > -1) {
          state.selectedIds.splice(idIndex, 1);
        } else {
          state.selectedIds.push(action.payload);
        }
      }
    },
    updateCampaignsProductData(
      state,
      action: PayloadAction<ProductVariants[]>
    ) {
      if (!isEmpty(action.payload)) {
        state.campaignProducts = action.payload;
      } else {
        state.campaignProducts = [];
      }
    },
    removeSelectedIds(state) {
      state.selectedIds = [];
    },
    updateHeaderSteps(
      state,
      action: PayloadAction<{ id: number; label: string }[]>
    ) {
      if (!isEmpty(action.payload)) {
        state.headerSteps = action.payload;
      } else {
        state.headerSteps = [];
      }
    },
  },
});

export const campaignReducer = campaignSlice.reducer;

export const {
  updateSelectedIds,
  removeSelectedIds,
  updateCampaignsProductData,
  updateHeaderSteps,
} = campaignSlice.actions;

const getcampaignState = (rootState: RootState): campaignState =>
  rootState[CAMPAIGN_FEATURE_KEY];

export const getSelectedIds = createSelector(
  getcampaignState,
  (state) => state.selectedIds
);

export const getCampaignsProduct = createSelector(
  getcampaignState,
  (state) => state.campaignProducts
);

export const getHeaderSteps = createSelector(
  getcampaignState,
  (state) => state.headerSteps
);
