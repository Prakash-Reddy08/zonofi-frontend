import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { ordersApi } from './api';
import { ActiveOrder, CreateOrderRequest, CreateOrderResponse } from './model';

const SLICE_FEATURE_KEY = 'Orders';

interface OrderData {
  order: ActiveOrder;
  sellerWorkspaceId?: string;
}

export const initialOrderState: OrderData = {
  order: {
    id: 0,
  },
  sellerWorkspaceId: '',
};

export const ordersSlice = createSlice({
  name: SLICE_FEATURE_KEY,
  initialState: initialOrderState,
  reducers: {
    addOrder(state, action: PayloadAction<CreateOrderResponse>) {
      state.order = {
        id: action.payload.id,
        customerWorkspaceId: state?.order?.customerWorkspaceId,
      };
    },
    updateOrder(state, action: PayloadAction<CreateOrderRequest>) {
      state.order = {
        id: state.order.id,
        orderRequest: action.payload,
        customerWorkspaceId: state?.order?.customerWorkspaceId,
      };
    },
    updateOrderDetails(
      state,
      action: PayloadAction<{
        id: number;
        sellerWorkspaceId: string;
        customerWorkspaceId?: string;
      }>
    ) {
      state.order = {
        id: action.payload.id,
        sellerWorkspaceId: action.payload.sellerWorkspaceId,
        customerWorkspaceId: action?.payload?.customerWorkspaceId ?? '',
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

export const { addOrder, updateOrder, updateOrderDetails } =
  ordersSlice.actions;

export const getOrdersSliceState = (rootState: RootState): OrderData =>
  rootState[SLICE_FEATURE_KEY];

export const getActiveOrder = createSelector(
  getOrdersSliceState,
  (state) => state.order
);
