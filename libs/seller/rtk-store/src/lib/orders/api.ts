import { Api } from '../../lib';
import _ from 'lodash';
import {
  CreateOrderRequest,
  CreateOrderResponse,
  addItemsToOrderResponse,
  addItemsToOrderRequest,
  ListOrderResponse,
  ListOrderRequest,
  FulfillmentLocationResponse,
  CustomerMetadataResponse,
  CustomerMetadataRequest,
  getProductsDetailsResponse,
  getProductsDetailsRequest,
  activeOrderResponse,
  CreateActiveOrderRequest,
  CreateActiveOrderResponse,
} from './model';

export const ordersApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    createOrUpdateOrder: builder.mutation<
      CreateOrderResponse,
      { body: CreateOrderRequest; workspaceId: string }
    >({
      query: (args) => ({
        url: `commerce-v2/orders/${args.workspaceId}`,
        method: 'POST',
        body: args.body,
      }),
    }),
    addItemsToOrder: builder.mutation<
      addItemsToOrderResponse,
      { body: addItemsToOrderRequest; workspaceId: string }
    >({
      query: (args) => ({
        url: `commerce-v2/orders/additemtoorder/${args.workspaceId}`,
        method: 'POST',
        body: args.body,
      }),
    }),
    getFulfillmentLocations: builder.query<
      FulfillmentLocationResponse,
      { principalWorkspaceId: string; inviteId?: string }
    >({
      query: (args) => ({
        url: `fulfillment-locations/${args.principalWorkspaceId}?inviteId=${args?.inviteId}`,
        method: 'GET',
      }),
    }),
    listOrders: builder.query<ListOrderResponse, ListOrderRequest>({
      query: (args) => ({
        url: 'commerce-v2/orders',
        method: 'GET',
        params: args,
      }),
    }),
    getOrderDetail: builder.query<
      CreateOrderResponse,
      { workspaceId: string; orderId: number }
    >({
      query: (args) => ({
        url: `commerce-v2/orders/${args.workspaceId}/${args.orderId}?sortBy=quantity&sortDirection=ASC&includeProductVariantAttributes=true`,
        method: 'GET',
      }),
    }),
    getCustomerMetadata: builder.query<
      CustomerMetadataResponse,
      { workspaceId: string; params: CustomerMetadataRequest }
    >({
      query(args) {
        return {
          url: `commerce/customer/metadata/${args.workspaceId}`,
          method: 'GET',
          params: args.params,
        };
      },
    }),
    getProductsDetails: builder.mutation<
      getProductsDetailsResponse[],
      { body: getProductsDetailsRequest; workspaceId: string }
    >({
      query: (args) => ({
        url: `commerce-v2/productVariant/${args.workspaceId}`,
        method: 'POST',
        body: args.body,
      }),
    }),
    UpdateOrderItem: builder.mutation<
      CreateOrderResponse,
      { body: CreateOrderRequest; workspaceId: string }
    >({
      query: (args) => ({
        url: `commerce-v2/orders/${args.workspaceId}`,
        method: 'POST',
        body: args.body,
      }),
    }),
    getCartDetails: builder.query<
    activeOrderResponse,
      { customerId: string; workspaceId: string }
    >({
      query(args) {
        const { customerId, workspaceId } = args;

        return {
          url: `commerce-v2/orders/active/order/${workspaceId}`,
          method: 'GET',
          params: { customerId },
        };
      },
    }),
    createActiveOrder: builder.mutation<
    CreateActiveOrderResponse,
      { CreateActiveOrderRequest: CreateActiveOrderRequest; workspaceId?: string; }
    >({
      query: (arg) => {
        const { CreateActiveOrderRequest, workspaceId } = arg;
        return {
          url: `commerce-v2/orders/additemtoactiveorder/${workspaceId}`,
          body: CreateActiveOrderRequest,
          method: 'POST',
        };
      },
    }),
  }),
});

export const {
  useAddItemsToOrderMutation,
  useGetFulfillmentLocationsQuery,
  useLazyGetFulfillmentLocationsQuery,
  useLazyListOrdersQuery,
  useLazyGetOrderDetailQuery,
  useCreateOrUpdateOrderMutation,
  useLazyGetCustomerMetadataQuery,
  useGetProductsDetailsMutation,
  useUpdateOrderItemMutation,
  useLazyGetCartDetailsQuery,
  useCreateActiveOrderMutation
} = ordersApi;
