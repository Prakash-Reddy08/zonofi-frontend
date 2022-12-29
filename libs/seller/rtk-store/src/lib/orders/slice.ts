import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { ordersApi } from './api';
import { ActiveOrder, CreateOrderResponse } from './model';

const SLICE_FEATURE_KEY = 'Orders';

interface OrderData {
  order: ActiveOrder;
}

export const initialOrderState: OrderData = {
  order: {
    id: 0,
  },
};

export const ordersSlice = createSlice({
  name: SLICE_FEATURE_KEY,
  initialState: initialOrderState,
  reducers: {
    addOrder(state, action: PayloadAction<CreateOrderResponse>) {
      state.order = {
        id: action.payload.id,
      };
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      ordersApi.endpoints.createOrder.matchFulfilled,
      (state, action) => {
        ordersSlice.caseReducers.addOrder(state, action);
      }
    );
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
