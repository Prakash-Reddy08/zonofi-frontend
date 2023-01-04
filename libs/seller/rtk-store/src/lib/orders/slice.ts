import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { ordersApi } from './api';
import { CreateOrderRequest, CreateOrderResponse } from './model';

const SLICE_FEATURE_KEY = 'Orders';

interface OrderData {
  order: CreateOrderResponse | null;
  request: CreateOrderRequest | null;
  principalWorkspaceDetails: {
    sellerId: string;
    customerId: string;
  };
}

export const initialOrderState: OrderData = {
  order: null,
  request: null,
  principalWorkspaceDetails: {
    sellerId: '',
    customerId: '',
  },
};

export const ordersSlice = createSlice({
  name: SLICE_FEATURE_KEY,
  initialState: initialOrderState,
  reducers: {
    addOrder(state, action: PayloadAction<CreateOrderResponse>) {
      state.order = action.payload;
    },
    addOrderRequest(state, action: PayloadAction<CreateOrderRequest>) {
      state.request = action.payload;
    },
    updatePrincipalWorkspaceDetails(
      state,
      action: PayloadAction<{ sellerId: string; customerId: string }>
    ) {
      state.principalWorkspaceDetails = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      ordersApi.endpoints.createOrder.matchFulfilled,
      (state, action) => {
        ordersSlice.caseReducers.addOrder(state, action);
      }
    );
    builder.addMatcher(
      ordersApi.endpoints.getOrderDetail.matchFulfilled,
      (state, action) => {
        ordersSlice.caseReducers.addOrder(state, action);
      }
    );
  },
});

export const ordersReducer = ordersSlice.reducer;

export const { addOrder, updatePrincipalWorkspaceDetails, addOrderRequest } =
  ordersSlice.actions;

export const getOrdersSliceState = (rootState: RootState): OrderData =>
  rootState[SLICE_FEATURE_KEY];

export const getActiveOrder = createSelector(
  getOrdersSliceState,
  (state) => state.order
);
export const getPrincipalWorkspaceDetails = createSelector(
  getOrdersSliceState,
  (state) => state.principalWorkspaceDetails
);
export const getOrderRequest = createSelector(
  getOrdersSliceState,
  (state) => state.request
);
