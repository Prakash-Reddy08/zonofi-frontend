import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CheckoutNotes, OrderRootState, ShippingAddress } from './order-model';

export const ORDER_FETAURE_KEY = 'orderData';

export interface OrderDataState {
  orderStatus: string;
  shippingAddress?: ShippingAddress;
  checkoutNotes?: CheckoutNotes;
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
    updateShippingAddress(state, action: PayloadAction<ShippingAddress>) {
      state.shippingAddress = action.payload;
    },
    updateCheckoutNotes(state, action: PayloadAction<CheckoutNotes>) {
      state.checkoutNotes = action.payload;
    },
  },
});

export const orderDataReducer = orderDataSlice.reducer;

export const { updateOrderStatus, updateShippingAddress, updateCheckoutNotes } =
  orderDataSlice.actions;

export const getOrderDataSliceState = (
  rootState: OrderRootState
): OrderDataState => rootState[ORDER_FETAURE_KEY];

export const getOrderStatus = createSelector(
  getOrderDataSliceState,
  (state) => state.orderStatus
);

export const getShippingAddress = createSelector(
  getOrderDataSliceState,
  (state) => state.shippingAddress
);

export const getCheckoutNotes = createSelector(
  getOrderDataSliceState,
  (state) => state.checkoutNotes
);
