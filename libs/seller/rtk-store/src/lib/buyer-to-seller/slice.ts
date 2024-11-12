import { PayloadAction, createSelector, createSlice } from '@reduxjs/toolkit';
import { isEmpty } from 'lodash';
import { RootState } from '../root';

export const BUYER_TO_SELLER_FEATURE_KEY = 'buyerToSellerData';

export interface BuyerToSellerDataState {
  customerIds: string[];
}

export const initialBuyerToSellerState: BuyerToSellerDataState = {
  customerIds: [],
};

export const buyerToSellerSlice = createSlice({
  name: BUYER_TO_SELLER_FEATURE_KEY,
  initialState: initialBuyerToSellerState,
  reducers: {
    updatedCustomerIds(state, action: PayloadAction<string>) {
      if (!isEmpty(action.payload)) {
        const id = action.payload;
        const index = state.customerIds.indexOf(id);
        if (index === -1) {
          state.customerIds.push(id);
        } else {
          state.customerIds.splice(index, 1);
        }
      } else {
        state.customerIds = [];
      }
    },
  },
});

export const buyerToSellerReducer = buyerToSellerSlice.reducer;

export const { updatedCustomerIds } = buyerToSellerSlice.actions;

export const getBuyerToSellerSliceState = (
  rootState: RootState
): BuyerToSellerDataState => rootState[BUYER_TO_SELLER_FEATURE_KEY];

export const getSelectedCustomerIds = createSelector(
  getBuyerToSellerSliceState,
  (state) => state.customerIds
);
