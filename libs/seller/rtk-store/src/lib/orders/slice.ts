import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { ActiveOrder } from './model';

const SLICE_FEATURE_KEY = 'Orders';

interface OrderData {
  order: ActiveOrder;
}

export const initialOrderState: OrderData = {
  order: {
    id: '',
  },
};

export const ordersSlice = createSlice({
  name: SLICE_FEATURE_KEY,
  initialState: initialOrderState,
  reducers: {
    addOrder(state, action: PayloadAction<ActiveOrder>) {
      state.order = action.payload;
    },
  },
});

export const ordersReducer = ordersSlice.reducer;

export const { addOrder } = ordersSlice.actions;

export const getOrdersSliceState = (rootState: RootState): OrderData =>
  rootState[SLICE_FEATURE_KEY];

export const getActiveOrder = createSelector(
  getOrdersSliceState,
  (state) => state.order
);
