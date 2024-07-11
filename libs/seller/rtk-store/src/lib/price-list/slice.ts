import { createSlice, createSelector, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';

export const PRICE_LIST_KEY = 'priceListData';

interface PriceListState {}

export const initialPriceListState: PriceListState = {};

export const priceListSlice = createSlice({
  name: PRICE_LIST_KEY,
  initialState: initialPriceListState,
  reducers: {},
});

export const getPriceListState = (rootState: RootState): PriceListState =>
  rootState[PRICE_LIST_KEY];
