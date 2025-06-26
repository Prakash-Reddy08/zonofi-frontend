import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { OrderRootState } from './order-model';

export const ORDER_FETAURE_KEY = 'orderData';

export interface OrderDataState {
  orderStatus: string;
}

export const initialOrderDataState: OrderDataState = {
  orderStatus: '',
};

export const orderDataSlice = createSlice({
  name: ORDER_FETAURE_KEY,
  initialState: initialOrderDataState,
  reducers: {
    updateOrderStatus(state, action: PayloadAction<string>) {
      state.orderStatus = action.payload;
    },
  },
});

export const orderDataReducer = orderDataSlice.reducer;

export const { updateOrderStatus } = orderDataSlice.actions;

export const getOrderDataSliceState = (
  rootState: OrderRootState
): OrderDataState => rootState[ORDER_FETAURE_KEY];

export const getOrderStatus = createSelector(
  getOrderDataSliceState,
  (state) => state.orderStatus
);
