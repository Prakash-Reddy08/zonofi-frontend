import { Api } from '../../lib';
import _ from 'lodash';
import {
  CreateOrderRequest,
  CreateOrderResponse,
  addItemsToOrderResponse,
  addItemsToOrderRequest,
} from './model';

export const ordersApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    createOrder: builder.mutation<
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
        url: `commerce-v2/orders/updateOrderLine/${args.workspaceId}`,
        method: 'POST',
        body: args.body,
      }),
    }),
    getFulfillmentLocations: builder.query<
      addItemsToOrderResponse,
      { body: addItemsToOrderRequest; principalWorkspaceId: string }
    >({
      query: (args) => ({
        url: `fulfillment-locations/${args.principalWorkspaceId}`,
        method: 'GET',
      }),
    }),
  }),
});

export const {
  useCreateOrderMutation,
  useAddItemsToOrderMutation,
  useGetFulfillmentLocationsQuery,
} = ordersApi;
