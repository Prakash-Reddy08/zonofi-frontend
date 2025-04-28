import { PayloadAction, createSelector, createSlice } from '@reduxjs/toolkit';
import { isEmpty, isNull } from 'lodash';
import { RootState } from '../root';
import { ProductVariantStateData } from './model';

export const BUYER_TO_SELLER_FEATURE_KEY = 'buyerToSellerData';

export interface BuyerToSellerDataState {
  buyerSelectedIds: (string | number)[];
  hasFetchedEmptyProducts: boolean;
  createCampaignData: {
    title: string;
    description: string;
    path: string;
    type: string;
  };
  productForCampaign: ProductVariantStateData[];
  needToReload: boolean;
}

export const initialBuyerToSellerState: BuyerToSellerDataState = {
  buyerSelectedIds: [],
  hasFetchedEmptyProducts: false,
  createCampaignData: {
    title: '',
    description: '',
    path: '',
    type: '',
  },
  productForCampaign: [],
  needToReload: false,
};

export const buyerToSellerSlice = createSlice({
  name: BUYER_TO_SELLER_FEATURE_KEY,
  initialState: initialBuyerToSellerState,
  reducers: {
    updatedBuyerSelectedIds(
      state,
      action: PayloadAction<
        | string
        | number
        | (string | number)[]
        | null
        | {
            id: string | number | (string | number)[] | null;
            isSingleSelection?: boolean;
          }
      >
    ) {
      let payload = action.payload;
      let isSingleSelection = false;

      if (
        typeof payload === 'object' &&
        payload !== null &&
        !Array.isArray(payload) &&
        'id' in payload
      ) {
        isSingleSelection = payload.isSingleSelection || false;
        payload = payload.id;
      }

      if (Array.isArray(payload)) {
        state.buyerSelectedIds = payload.filter((id) => id != null);
      } else if (payload !== null) {
        if (isSingleSelection) {
          if (state.buyerSelectedIds.includes(payload)) {
            state.buyerSelectedIds = [];
          } else {
            state.buyerSelectedIds = [payload];
          }
        } else {
          const idIndex = state.buyerSelectedIds.indexOf(payload);
          if (idIndex > -1) {
            state.buyerSelectedIds.splice(idIndex, 1);
          } else {
            state.buyerSelectedIds.push(payload);
          }
        }
      } else {
        state.buyerSelectedIds = [];
      }
    },
    updateHasFetchedEmptyProducts(state, action: PayloadAction<boolean>) {
      state.hasFetchedEmptyProducts = action.payload;
    },
    updateCreateCampaignData(
      state,
      action: PayloadAction<{
        title: string;
        description: string;
        path: string;
        type: string;
      }>
    ) {
      if (!isNull(action.payload)) {
        state.createCampaignData = action.payload;
      } else {
        state.createCampaignData = {
          title: '',
          description: '',
          path: '',
          type: '',
        };
      }
    },
    updateProductForCampiagn(
      state,
      action: PayloadAction<ProductVariantStateData[]>
    ) {
      if (!isEmpty(action.payload)) {
        state.productForCampaign = action.payload;
      } else {
        state.productForCampaign = [];
      }
    },
    updateNeedToReloadApi(state, action: PayloadAction<boolean>) {
      state.needToReload = action.payload;
    },
  },
});

export const buyerToSellerReducer = buyerToSellerSlice.reducer;

export const {
  updatedBuyerSelectedIds,
  updateHasFetchedEmptyProducts,
  updateCreateCampaignData,
  updateProductForCampiagn,
  updateNeedToReloadApi,
} = buyerToSellerSlice.actions;

export const getBuyerToSellerSliceState = (
  rootState: RootState
): BuyerToSellerDataState => rootState[BUYER_TO_SELLER_FEATURE_KEY];

export const getBuyerSelectedIds = createSelector(
  getBuyerToSellerSliceState,
  (state) => state.buyerSelectedIds
);

export const getHasFetchedEmptyProducts = createSelector(
  getBuyerToSellerSliceState,
  (state) => state.hasFetchedEmptyProducts
);

export const getCreateCampaignData = createSelector(
  getBuyerToSellerSliceState,
  (state) => state.createCampaignData
);

export const getProductsForCampaign = createSelector(
  getBuyerToSellerSliceState,
  (state) => state.productForCampaign
);

export const getNeedToReloadApi = createSelector(
  getBuyerToSellerSliceState,
  (state) => state.needToReload
);
