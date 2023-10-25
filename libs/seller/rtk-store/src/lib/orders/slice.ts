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
  AddItemToActiveOrderResponse,
  PoFile,
  POLineData,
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
  defaultSelectOrderItems: boolean;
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
    spaceName: '',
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
  defaultSelectOrderItems: false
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
    updateSelectedCustomerDetails(
      state,
      action: PayloadAction<{ id: string; name: string }>
    ) {
      state.selectedCustomer = action.payload;
    },
    updateDeletePOFileId(state, action: PayloadAction<string | null>) {
      state.deletePOFileId = action.payload;
    },
    updateDefaultSelectOrderItems(state, action: PayloadAction<boolean>) {
      state.defaultSelectOrderItems = action.payload;
    },
    updatePOFileLine(state, action: PayloadAction<AddItemToActiveOrderResponse>) {
      if (action.payload && state.activePOOrder && state.activePOOrder.files) {
        const updatedOrderLines = action.payload.orders.flatMap(order => order.orderLine);

        if (!state.activePOOrder.files) {
          state.activePOOrder.files = [];
        }

        state.activePOOrder.files = state.activePOOrder.files.map(file => {
          if (file.lines) {
            file.lines = file.lines.map(poLine => {
              const matchingOrderLine = updatedOrderLines.find(orderLine => orderLine.id === poLine.orderLineId);
              if (matchingOrderLine) {
                // Update existing poLine if a matchingOrderLine is found
                return {
                  ...poLine,
                  description: matchingOrderLine.description,
                  skuName: matchingOrderLine.skuName,
                  unitPrice: matchingOrderLine.unitPrice,
                  // Add or replace more fields to update here as per your requirements
                };
              }
              return poLine; // Return the poLine unchanged if no match is found
            });

            // Adding new OrderLines to the lines array if they aren't already present
            updatedOrderLines.forEach(orderLine => {
              if (file && file.lines && !file?.lines.some(poLine => poLine.orderLineId === orderLine.id)) {
                const newPOLine: POLineData = {
                  id: 'NewId',
                  orderLineId: orderLine.id,
                  proratedLinePrice: orderLine.proratedLinePrice.toString(),
                  proratedLinePriceWithTax: orderLine.proratedLinePriceWithTax.toString(),
                  linePrice: orderLine.linePrice.toString(),
                  linePriceWithTax: orderLine.linePriceWithTax.toString(),
                  discountedLinePrice: orderLine.discountedLinePrice.toString(),
                  discountedLinePriceWithTax: orderLine.discountedLinePriceWithTax.toString(),
                  unitPrice: orderLine.unitPrice,
                  quantity: orderLine.quantity,
                  productVariantId: orderLine.productVariantId,
                  // Assign other necessary fields with default or appropriate values
                  divisionName: '',
                  status: '',
                  CFA: '',
                  divisionId: '',
                  orderId: 0,
                  promotionId: 0,
                  refOrderNumber: '',
                  CFAId: '',
                  modeOfOrder: 'manual',
                  schemeType: '',
                  discountedUnitPrice: 0,
                };
                file.lines.push(newPOLine);
              }
            });

          } else {
            // If the file does not have a lines property, simply assign the updatedOrderLines to it
            //file.lines = updatedOrderLines;
          }

          return file;
        });
      }
    }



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
  updateDefaultSelectOrderItems,
  updatePOFileLine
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
export const getDefaultSelectOrderItems = createSelector(
  getOrdersSliceState,
  (state) => state?.defaultSelectOrderItems
)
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
