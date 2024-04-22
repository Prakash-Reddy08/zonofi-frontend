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
  PoOrderDetailsResponse,
  AddItemToActiveOrderResponse,
  AddItemToActiveOrderRequest,
  POLineData,
  CartSummary,
  OrderData as OrderData1,
  LineData,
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
  cartSummary: CartSummary;
  currentPOFile?: PoOrderDetailsResponse;
  latestOrder?: OrderData1;
  reOrderProductsList: LineData[];
  reOrderProductsSelectedList: LineData[];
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
  cartSummary: {
    totalFreeQuantity: 0,
    totalSKUCount: 0,
    grossOrderValue: 0,
    totalDiscount: 0,
    totalTax: 0,
    totalItemsCount: 0,
    totalOrderValue: 0,
    grossOrderNumber: 0,
  },
  reOrderProductsList: [],
  reOrderProductsSelectedList: [],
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
    updateCartSummary(state, action: PayloadAction<CartSummary>) {
      state.cartSummary = action.payload;
    },
    updateReOrderProductList(state, action: PayloadAction<LineData[]>) {
      state.reOrderProductsList = action.payload;
    },
    updateReOrderProductsSelectedList(
      state,
      action: PayloadAction<LineData[]>
    ) {
      state.reOrderProductsSelectedList = action.payload;
    },
    updatePOFileLine(
      state,
      action: PayloadAction<{
        response: AddItemToActiveOrderResponse;
        request: AddItemToActiveOrderRequest;
        variantId: number[];
      }>
    ) {
      const activeOrder: PoListOrderResponse = JSON.parse(
        JSON.stringify(state.activePOOrder)
      );
      if (action.payload && action.payload.response.orders && activeOrder) {
        action.payload.response.orders.forEach((order) => {
          const matchingFileIndex = activeOrder.files.findIndex(
            (file) => file.id === order.pofileId
          );
          const updatedLines: POLineData[] = order.orderLine.map((line) => ({
            id: line.id?.toString(),
            orderLineId: line.id,
            proratedLinePrice: (line.proratedLinePrice * 100).toString(),
            proratedLinePriceWithTax: (
              line.proratedLinePriceWithTax * 100
            ).toString(),
            linePrice: (line.linePrice * 100).toString(),
            linePriceWithTax: (line.linePriceWithTax * 100).toString(),
            discountedLinePrice: (line.discountedLinePrice * 100).toString(),
            product: {
              sku: line.sku || line.description,
              description: line.description || line.skuName,
              name: line.skuName,
              productVariantId: line.productVariantId,
            },
            discountedLinePriceWithTax: (
              line.discountedLinePriceWithTax * 100
            ).toString(),
            unitPrice: line.unitPrice * 100,
            quantity: line.quantity,
            productVariantId: line.productVariantId,
            divisionId: line.divisionId,
            divisionName: line.divisionName,
            status: 'ORDER_CREATED',
            CFA: order.CFA,
            headDivisionId: order?.headDivisionId ?? '',
            headDivisionName: order.headDivisionName,
            orderId: order.id,
            promotionId: line?.adjustments?.[0]?.promotionId ?? 0,
            refOrderNumber: '',
            CFAId: order.fullFillmentLocationId,
            modeOfOrder:
              order?.importSource ||
              action?.payload.request?.source ||
              'manual',
            schemeType: '',
            discountedUnitPrice:
              (Number(line.proratedLinePrice) * 100) / line.quantity,
          }));

          if (matchingFileIndex > -1) {
            activeOrder.files[matchingFileIndex].lines?.forEach((oldLine) => {
              if (oldLine.orderId) {
                if (String(oldLine?.orderId) !== String(order?.id)) {
                  updatedLines.push(oldLine);
                } else {
                  const matchedLineIndex = updatedLines.findIndex(
                    (line) =>
                      Number(line.orderLineId) === Number(oldLine.orderLineId)
                  );
                  if (matchedLineIndex > -1) {
                    const newUpdatedLine = oldLine;
                    newUpdatedLine.quantity =
                      updatedLines[matchedLineIndex].quantity;
                    updatedLines[matchedLineIndex] = newUpdatedLine;
                  }
                }
              }
            });

            if (order.importSource !== 'manual') {
              const linesWithoutOrderLineId =
                activeOrder.files[matchingFileIndex].lines?.filter(
                  (line) => !line.orderLineId
                ) ?? [];
              activeOrder.files[matchingFileIndex].lines = [
                ...updatedLines,
                ...linesWithoutOrderLineId,
              ];
            } else {
              // Manual order case:
              activeOrder.files[matchingFileIndex].lines = updatedLines.sort(
                (orderLineA, orderLineB) =>
                  Number(orderLineA?.orderLineId) -
                  Number(orderLineB?.orderLineId)
              );
            }
            activeOrder.files[matchingFileIndex].skuCount =
              activeOrder.files[matchingFileIndex].lines?.length ?? 0;
          } else {
            const newFile: PoFile = {
              id: order.pofileId,
              number: '2',
              uploadedDate: new Date().toISOString(),
              skuCount: updatedLines?.length,
              totalItemsCount: 0,
              importSource: 'manual',
              lines: updatedLines,

              subTotal: '',
              subTotalWithTax: '',
              taxAmount: '',
              discount: '',
              total: '',
              totalWithTax: '',
              proratedPrice: '',
              status: '',
              proratedPriceWithTax: 0,
            };

            activeOrder.files.push(newFile);
          }
        });
      }
      state.activePOOrder = activeOrder;
    },
    updatePOFile(
      state,
      action: PayloadAction<{ response: PoOrderDetailsResponse }>
    ) {
      const activeOrder: PoListOrderResponse = JSON.parse(
        JSON.stringify(state.activePOOrder)
      );

      const matchedFileIndex = activeOrder.files.findIndex(
        (poFile) => poFile.id === action.payload.response?.pofileId
      );
      if (matchedFileIndex > -1) {
        const newPOFile = activeOrder.files[matchedFileIndex];
        newPOFile.lines =
          action.payload.response.lines?.map((x) => ({
            id: x?.poFileLineId ?? '',
            divisionName: x?.divisionName ?? '',
            proratedLinePrice: x?.proratedLinePrice ?? '',
            proratedLinePriceWithTax: x?.proratedLinePriceWithTax ?? '',
            status: x?.status ?? '',
            orderLineId: x?.orderLineId ?? 1,
            productVariantId: x?.productVariantId ?? 1,
            linePrice: x?.linePrice ?? '',
            linePriceWithTax: x?.linePriceWithTax ?? '',
            discountedLinePrice: x?.discountedLinePrice ?? '',
            discountedLinePriceWithTax: x?.discountedLinePriceWithTax ?? '',
            unitPrice: Number(x?.unitPrice) || 0,
            CFA: x.cfa || '',
            quantity: x.quantity || 0,
            divisionId: x.divisionId || '',
            orderId: x.orderId ?? 0,
            product: {
              sku: x?.productVariant?.sku ?? '',
              MOQ: x?.MOQ ?? 1,
              description: x?.productVariant?.translations?.[0]?.name ?? '',
              name: x?.productVariant?.translations?.[0]?.name ?? '',
              packSize: x.packSize ?? 1,
              productVariantId: x.productVariantId ?? 1,
            },
            promotionId: 0,
            headDivisionId: x.headDivisionId ?? '',
            headDivisionName: x.headDivisionName ?? '',
            refOrderNumber: x.refOrderNumber ?? '',
            CFAId: x.cfaId ?? '',
            modeOfOrder: newPOFile?.importSource ?? 'upload',
            schemeType: '',
            discountedUnitPrice: Number(x?.discountedUnitPrice) || 0,
            taxCategory: x?.taxLines?.[0]?.taxCategory ?? '',
            errorMessage: x.errorMessage ?? '',
          })) ?? [];

        activeOrder.files[matchedFileIndex] = newPOFile;
      }

      state.activePOOrder = activeOrder;
    },
    updateCurrentPoFile(state, action: PayloadAction<PoOrderDetailsResponse>) {
      state.currentPOFile = action.payload;
    },
    updateLatestOrder(state, action: PayloadAction<OrderData1>) {
      state.latestOrder = action.payload;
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
    builder.addMatcher(
      ordersApi.endpoints.cartSummary.matchFulfilled,
      (state, action) => {
        ordersSlice.caseReducers.updateCartSummary(state, action);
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
  updatePOFileLine,
  updatePOFile,
  updateCurrentPoFile,
  updateLatestOrder,
  updateReOrderProductList,
  updateReOrderProductsSelectedList,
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

export const getReOrderProductsList = createSelector(
  getOrdersSliceState,
  (state) => state?.reOrderProductsList
);

export const getReOrderProductsSelectedList = createSelector(
  getOrdersSliceState,
  (state) => state?.reOrderProductsSelectedList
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

export const getCartSummary = createSelector(
  getOrdersSliceState,
  (state) => state?.cartSummary
);

export const getCurrentPOFile = createSelector(
  getOrdersSliceState,
  (state) => state.currentPOFile
);

export const getLatestOrder = createSelector(
  getOrdersSliceState,
  (state) => state?.latestOrder
);
