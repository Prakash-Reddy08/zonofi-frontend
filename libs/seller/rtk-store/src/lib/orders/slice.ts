import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { ordersApi } from './api';
import {
  activeOrderResponse,
  CreateOrderRequest,
  CreateOrderResponse,
  FulfillmentLocation,
  FulfillmentLocationResponse,
  PrincipalWorkspaceDetails,
} from './model';

const SLICE_FEATURE_KEY = 'Orders';

interface OrderData {
  order: CreateOrderResponse | null;
  request: CreateOrderRequest | null;
  principalWorkspaceDetails: PrincipalWorkspaceDetails;
  fulfillmentLocations: FulfillmentLocation[] | null;
  modifiedProductIds: string[];
  activeOrder: activeOrderResponse | null;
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
  // activeOrder: null,
  activeOrder: {
  id: 0,
  documentDate: '',
  status: '',
  orderConfirmationETA: '',
  subTotal: '',
  subTotalWithTax: '',
  subTotalWithTaxAmount: '',
  taxAmount: '',
  total: '',
  totalWithTax: '',
  fullFillmentLocationId: '',
  createdAt: '',
  updatedAt: '',
  orderHistory: [''],
  orderLine: [],
  totalQuantity: 0,
  discount: '',
  facets: []
  },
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
    updateModifiedProductIds(state, action: PayloadAction<string[]>) {
      state.modifiedProductIds = action.payload;
    },
    addActiveOrder(state, action: PayloadAction<activeOrderResponse>){
      state.activeOrder = action.payload;
    },
    // updateActiveOrder(state, action): PayloadAction<activeOrderResponse></activeOrderResponse></activeOrderResponse>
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
      ordersApi.endpoints.getCartDetails.matchFulfilled,
      (state, action) => {
        console.log("Rakshit234",state);
        ordersSlice.caseReducers.addActiveOrder(state, action);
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
} = ordersSlice.actions;

export const getOrdersSliceState = (rootState: RootState): OrderData =>
  rootState[SLICE_FEATURE_KEY];

export const getActiveOrder = createSelector(
  getOrdersSliceState,
  (state) => state?.order
);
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
export const getActiveCartOrder = createSelector(
  getOrdersSliceState,
  (state) => state?.activeOrder
);

export const updateActiveOrder = createSelector(
  getOrdersSliceState,
  (state) => state?.activeOrder?.orderLine 
);
