import { PayloadAction, createSelector, createSlice } from '@reduxjs/toolkit';
import { isEmpty, isArray, defaultTo } from 'lodash';
import { RootState } from '../root';
import { ProductVariants } from '../products';

export interface campaignState {
  selectedIds: number[];
  campaignProducts: ProductVariants[];
  headerSteps: { id: number; label: string }[];
  bodyPartKeysData: { key: string; label: string; value: string }[];
  ctwaInfo: { [key: string]: string };
  mediafile: {
    path: string;
    type: string;
  } | null;
}

export const initialcampaignState: campaignState = {
  selectedIds: [],
  campaignProducts: [],
  headerSteps: [],
  bodyPartKeysData: [],
  ctwaInfo: {},
  mediafile: null,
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
    updateTemplateCampaignData(
      state,
      action: PayloadAction<{
        bodyPartKeysData?: { key: string; label: string; value: string }[];
        ctwaInfo?: { [key: string]: string };
        mediafile?: {
          path: string;
          type: string;
        } | null;
      }>
    ) {
      const { bodyPartKeysData, ctwaInfo, mediafile } = action.payload;

      state.bodyPartKeysData = defaultTo(bodyPartKeysData, []);
      state.ctwaInfo = defaultTo(ctwaInfo, {});
      state.mediafile = defaultTo(mediafile, null);
    },
  },
});

export const campaignReducer = campaignSlice.reducer;

export const {
  updateSelectedIds,
  removeSelectedIds,
  updateCampaignsProductData,
  updateHeaderSteps,
  updateTemplateCampaignData,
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

export const getBodyPartKeysData = createSelector(
  getcampaignState,
  (state) => state.bodyPartKeysData
);

export const getCtwaInfo = createSelector(
  getcampaignState,
  (state) => state.ctwaInfo
);

export const getMediafile = createSelector(
  getcampaignState,
  (state) => state.mediafile
);
