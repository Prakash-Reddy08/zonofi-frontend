import { PayloadAction, createSelector, createSlice } from '@reduxjs/toolkit';
import { isNull } from 'lodash';
import { RootState } from '../root';

export const BUYER_TO_SELLER_FEATURE_KEY = 'buyerToSellerData';

export interface BuyerToSellerDataState {
  buyerSelectedIds: (string | number)[];
}

export const initialBuyerToSellerState: BuyerToSellerDataState = {
  buyerSelectedIds: [],
};

export const buyerToSellerSlice = createSlice({
  name: BUYER_TO_SELLER_FEATURE_KEY,
  initialState: initialBuyerToSellerState,
  reducers: {
    updatedBuyerSelectedIds(
      state,
      action: PayloadAction<string | number | null>
    ) {
      if (!isNull(action.payload)) {
        const id = action.payload;
        const index = state.buyerSelectedIds.indexOf(id);

        if (index === -1) {
          state.buyerSelectedIds.push(id);
        } else {
          state.buyerSelectedIds.splice(index, 1);
        }
      } else {
        state.buyerSelectedIds = [];
      }
    },
  },
});

export const buyerToSellerReducer = buyerToSellerSlice.reducer;

export const { updatedBuyerSelectedIds } = buyerToSellerSlice.actions;

export const getBuyerToSellerSliceState = (
  rootState: RootState
): BuyerToSellerDataState => rootState[BUYER_TO_SELLER_FEATURE_KEY];

export const getBuyerSelectedIds = createSelector(
  getBuyerToSellerSliceState,
  (state) => state.buyerSelectedIds
);
