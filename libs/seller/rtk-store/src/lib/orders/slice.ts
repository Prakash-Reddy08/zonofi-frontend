import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { ordersApi } from './api';
import {
  CreateOrderRequest,
  CreateOrderResponse,
  FulfillmentLocation,
  FulfillmentLocationResponse,
  PrincipalWorkspaceDetails,
  ActiveOrder,
  OrderLine,
  PoListOrderResponse,
  PoFile,
} from './model';
import _ from 'lodash';

const SLICE_FEATURE_KEY = 'Orders';

interface OrderData {
  order: CreateOrderResponse | null;
  request: CreateOrderRequest | null;
  principalWorkspaceDetails: PrincipalWorkspaceDetails;
  fulfillmentLocations: FulfillmentLocation[] | null;
  modifiedProductIds: number[];
  activeOrder: ActiveOrder | null;
  cartOrderLine: OrderLine[] | null;
  currentOrderId: string;
  activePOOrder: PoListOrderResponse | null;
  selectedCustomer: {
    id: string;
    name: string;
  };
  deletePOFileId: string | null;
}

export const initialOrderState: OrderData = {
  order: null,
  request: null,
  principalWorkspaceDetails: {
    sellerId: '',
    customerId: '',
    inviteId: '',
    id: '',
    isCfa: false,
  },
  fulfillmentLocations: null,
  modifiedProductIds: [],
  activeOrder: null,
  cartOrderLine: [],
  currentOrderId: '',
  activePOOrder: null,
  selectedCustomer: {
    id: '',
    name: '',
  },
  deletePOFileId: null,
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

    updateActiveOrder(state, action: PayloadAction<ActiveOrder>) {
      state.activeOrder = action.payload;
    },
    updateCurrentOrderId(state, action: PayloadAction<string>) {
      state.currentOrderId = action.payload;
    },
    updateActivePOOrder(state, action: PayloadAction<PoListOrderResponse>) {
      state.activePOOrder = action.payload;
    },
    updateActivePOOrderFiles(state, action: PayloadAction<PoFile[]>) {
      if (state.activePOOrder) {
        state.activePOOrder = { ...state.activePOOrder, files: action.payload };
      }
    },
    updateSelectedCustomerDetails(
      state,
      action: PayloadAction<{ id: string; name: string }>
    ) {
      state.selectedCustomer = action.payload;
    },
    updateDeletePOFileId(state, action: PayloadAction<string | null>) {
      state.deletePOFileId = action.payload;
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
      ordersApi.endpoints.listCart.matchFulfilled,
      (state, action) => {
        ordersSlice.caseReducers.updateActivePOOrder(state, action);
      }
    );
    builder.addMatcher(
      ordersApi.endpoints.getFulfillmentLocations.matchFulfilled,
      (state, action) => {
        ordersSlice.caseReducers.addFulfillments(state, action);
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
  updateCurrentOrderId,
  updateSelectedCustomerDetails,
  updateDeletePOFileId,
  updateActivePOOrderFiles,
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

export const getActiveOrder = createSelector(
  getOrdersSliceState,
  (state) => state?.activeOrder
);

export const getActiveOrderLines = createSelector(
  getOrdersSliceState,
  (state) => _.flatMap(state?.activeOrder?.orders, 'orderLine')
);

export const getActivePOOrderLines = createSelector(
  getOrdersSliceState,
  (state) => _.flatMap(state?.activePOOrder?.files, 'lines')
);

export const getActivePoOrderFiles = createSelector(
  getOrdersSliceState,
  (state) => state?.activePOOrder?.files
);
export const getActivePoOrderSummary = createSelector(
  getOrdersSliceState,
  (state) => state?.activePOOrder?.summary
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

export const getCurrentOrderId = createSelector(
  getOrdersSliceState,
  (state) => state?.currentOrderId
);

export const getSelectedCustomerDetails = createSelector(
  getOrdersSliceState,
  (state) => state?.selectedCustomer
);

export const getDeletePOFileId = createSelector(
  getOrdersSliceState,
  (state) => state?.deletePOFileId
);
