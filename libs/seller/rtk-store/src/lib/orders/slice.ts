import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { ordersApi } from './api';
import {
  CreateOrderRequest,
  CreateOrderResponse,
  FulfillmentLocation,
  FulfillmentLocationResponse,
  PrincipalWorkspaceDetails,
  LatestOrderDetailsResponse,
  ActiveOrder,
  OrderLine,
} from './model';
import _ from 'lodash';

const SLICE_FEATURE_KEY = 'Orders';

interface OrderData {
  order: CreateOrderResponse | null;
  request: CreateOrderRequest | null;
  principalWorkspaceDetails: PrincipalWorkspaceDetails;
  fulfillmentLocations: FulfillmentLocation[] | null;
  modifiedProductIds: number[];
  latestOrders: LatestOrderDetailsResponse | null;
  activeOrder: ActiveOrder | null;
  cartOrderLine: OrderLine[] | null;
}

export const initialOrderState: OrderData = {
  order: null,
  request: null,
  principalWorkspaceDetails: {
    sellerId: '',
    customerId: '',
    inviteId: '',
    id: '',
  },
  fulfillmentLocations: null,
  modifiedProductIds: [],
  latestOrders: null,
  activeOrder: null,
  cartOrderLine: [],
};

export const ordersSlice = createSlice({
  name: SLICE_FEATURE_KEY,
  initialState: initialOrderState,
  reducers: {
    addOrder(state, action: PayloadAction<CreateOrderResponse>) {
      state.order = action.payload;
    },
    addFulfillments(state, action: PayloadAction<FulfillmentLocationResponse>) {
      state.fulfillmentLocations = action.payload.locations;
    },
    addOrderRequest(state, action: PayloadAction<CreateOrderRequest>) {
      state.request = action.payload;
    },
    updatePrincipalWorkspaceDetails(
      state,
      action: PayloadAction<PrincipalWorkspaceDetails>
    ) {
      state.principalWorkspaceDetails = action.payload;
    },
    updateModifiedProductIds(state, action: PayloadAction<number[]>) {
      state.modifiedProductIds = action.payload;
    },
    addLatestOrders(state, action: PayloadAction<LatestOrderDetailsResponse>) {
      state.latestOrders = action.payload;
    },
    updateActiveOrder(state, action: PayloadAction<ActiveOrder>) {
      state.activeOrder = action.payload;
      state.cartOrderLine =
        _.flatMap(state.activeOrder?.orders, 'orderLine') || [];
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      ordersApi.endpoints.createOrUpdateOrder.matchFulfilled,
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
    builder.addMatcher(
      ordersApi.endpoints.getFulfillmentLocations.matchFulfilled,
      (state, action) => {
        ordersSlice.caseReducers.addFulfillments(state, action);
      }
    );
    builder.addMatcher(
      ordersApi.endpoints.getLatestOrdersDetails.matchFulfilled,
      (state, action) => {
        ordersSlice.caseReducers.addLatestOrders(state, action);
      }
    );
    builder.addMatcher(
      ordersApi.endpoints.getActiveOrder.matchFulfilled,
      (state, action) => {
        ordersSlice.caseReducers.updateActiveOrder(state, action);
      }
    );
  },
});

export const ordersReducer = ordersSlice.reducer;

export const {
  addOrder,
  updatePrincipalWorkspaceDetails,
  addOrderRequest,
  updateModifiedProductIds,
  updateActiveOrder,
} = ordersSlice.actions;

export const getOrdersSliceState = (rootState: RootState): OrderData =>
  rootState[SLICE_FEATURE_KEY];

// export const getActiveOrder = createSelector(
//   getOrdersSliceState,
//   (state) => state?.order
// );
export const getPrincipalWorkspaceDetails = createSelector(
  getOrdersSliceState,
  (state) => state?.principalWorkspaceDetails
);
export const getOrderRequest = createSelector(
  getOrdersSliceState,
  (state) => state?.request
);
export const getFulfillmentLocations = createSelector(
  getOrdersSliceState,
  (state) => state?.fulfillmentLocations
);
export const getModifiedProductIds = createSelector(
  getOrdersSliceState,
  (state) => state?.modifiedProductIds
);
export const getLatestOrders = createSelector(
  getOrdersSliceState,
  (state) => state?.latestOrders
);

export const getActiveOrder = createSelector(
  getOrdersSliceState,
  (state) => state?.activeOrder
);

export const getOrder = createSelector(
  [getOrdersSliceState, (filter) => filter],
  (state, id: number) => {
    return {
      order: state?.activeOrder?.orders?.find((x) => x.id === id),
      summary: state?.activeOrder?.summary,
    };
  }
);

export const getCartOrderLine = createSelector(
  getOrdersSliceState,
  (state) => state?.cartOrderLine
);
