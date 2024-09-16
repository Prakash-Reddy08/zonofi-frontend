import { PayloadAction, createSelector, createSlice } from '@reduxjs/toolkit';
import { PriceListSearchResponse } from './model';
import { RootState } from '../root';

export const PRICE_LIST_FEATURE_KEY = 'priceList';

export interface PriceListDataState {
  priceListSearchData: PriceListSearchResponse;
  savedProductIds: number[];
}

export const initialPriceListState: PriceListDataState = {
  priceListSearchData: { products: [] },
  savedProductIds: [],
};

export const priceListSlice = createSlice({
  name: PRICE_LIST_FEATURE_KEY,
  initialState: initialPriceListState,
  reducers: {
    updatePriceListSearchData(
      state,
      action: PayloadAction<PriceListSearchResponse>
    ) {
      state.priceListSearchData = action.payload;
    },
    updateProductId(state, action: PayloadAction<number>) {
      const productId = action.payload;
      const index = state.savedProductIds.indexOf(productId);

      if (index > -1) {
        state.savedProductIds.splice(index, 1);
      } else {
        state.savedProductIds.push(productId);
      }
    },
    clearProductId(state) {
      state.savedProductIds = [];
    },
  },
});

export const priceListReducer = priceListSlice.reducer;

export const { updatePriceListSearchData, updateProductId, clearProductId } =
  priceListSlice.actions;

export const getPriceListSliceState = (
  rootState: RootState
): PriceListDataState => rootState[PRICE_LIST_FEATURE_KEY];

export const getPriceListSearchData = createSelector(
  getPriceListSliceState,
  (state) => state.priceListSearchData
);

export const getSavedProductIds = createSelector(
  getPriceListSliceState,
  (state) => state.savedProductIds
);
