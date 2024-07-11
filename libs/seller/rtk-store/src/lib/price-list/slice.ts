import { createSlice, createSelector, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { GetPriceListItemsRsponse } from './model';

export const PRICE_LIST_KEY = 'priceListData';

interface PriceListState {
  editPriceListDetails: GetPriceListItemsRsponse;
}

export const initialPriceListState: PriceListState = {
  editPriceListDetails: {
    priceList: [],
    getPriceListProducts: [],
  },
};

export const priceListSlice = createSlice({
  name: PRICE_LIST_KEY,
  initialState: initialPriceListState,
  reducers: {
    addEditPriceListDetails(
      state,
      action: PayloadAction<GetPriceListItemsRsponse>
    ) {
      state.editPriceListDetails.priceList = action.payload.priceList;
      state.editPriceListDetails.getPriceListProducts =
        action.payload.getPriceListProducts;
    },
  },
});

export const getPriceListState = (rootState: RootState): PriceListState =>
  rootState[PRICE_LIST_KEY];

export const { addEditPriceListDetails } = priceListSlice.actions;

export const getEditPriceListDetails = createSelector(
  getPriceListState,
  (state) => state.editPriceListDetails
);
