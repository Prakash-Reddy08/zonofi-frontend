import _ from 'lodash';
import { Api } from '../api';
import { ListInputItemOptions, addListInputItems } from '../filter';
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
  LatestOrderDetailsResponse,
  LatestOrderDetailsRequest,
  AddItemToActiveOrderRequest,
  ActiveOrder,
  AddItemToActiveOrderResponse,
  UploadOrderFileRequest,
  UploadOrderFileResponse,
  PoListOrderRequest,
  PoListOrderResponse,
  OrderCheckoutRequest,
  CheckoutOrder,
  ManualProductMappingResponse,
  ManualProductMappingRequest,
  PoOrderDetailsResponse,
  DeletePoFileRequest,
  DeletePoFileResponse,
  DownloadOrderInvoiceRequest,
  TrackPODetailsRequest,
  DownloadOrderRequest,
  DeleteLinesRequest,
  CartSummary,
  OrderFilterResponse,
  OrderFilterRequest,
  OrderStatusEnumVal,
  OrderSchemeSummaryRepsonse,
  OrderSchemeSummaryRequest,
} from './model';
import {
  updateCurrentPoFile,
  updateLatestOrder,
  updatePOFile,
  updatePOFileLine,
} from './slice';
import { OrderStatusEnum } from '../helpers';

export const ordersApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    createOrUpdateOrder: builder.mutation<
      CreateOrderResponse,
      { body: CreateOrderRequest; workspaceId: string }
    >({
      query: (args) => ({
        url: `hub/commerce-v2/orders/${args.workspaceId}?sellerWorkspaceId=${args.workspaceId}`,
        method: 'POST',
        body: args.body,
      }),
    }),
    addItemsToOrder: builder.mutation<
      addItemsToOrderResponse,
      { body: addItemsToOrderRequest; workspaceId: string }
    >({
      query: (args) => ({
        url: `hub/commerce-v2/orders/additemtoorder/${args.workspaceId}?sellerWorkspaceId=${args.workspaceId}`,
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
    listOrders: builder.mutation<ListOrderResponse, ListOrderRequest>({
      query: (args) => ({
        url: `hub/commerce-v2/orders?sellerWorkspaceId=${args.params.workspaceId}`,
        method: 'POST',
        body: args.body,
        params: args.params,
      }),
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled
          .then((response) => {
            if (
              request.body?.sortBy === 'orderDate' &&
              request.body?.sortDirection === 'DESC'
            ) {
              dispatch(updateLatestOrder(response?.data?.order[0]));
            }
          })
          .catch((error) => console.log(error));
      },
    }),
    ordersFilters: builder.mutation<OrderFilterResponse, OrderFilterRequest>({
      query: (args) => ({
        url: `hub/commerce-v2/order-filter?sellerWorkspaceId=${args.workspaceId}`,
        method: 'POST',
        body: args,
      }),
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled
          .then((response) => {
            const mapDataToInputItems = (
              data: any,
              idKey: any,
              valueKey: any
            ) =>
              data?.map((x: any) => ({
                id: x[idKey],
                value: x[valueKey],
                selected: false,
              }));

            const cfaInputItems = mapDataToInputItems(
              response?.data?.fulfillments,
              'cfaIds',
              'cfaName'
            )?.filter((x: any) => x.value);
            dispatch(
              addListInputItems({
                inputItems: cfaInputItems,
                key: ListInputItemOptions.cfa,
              })
            );
            const headDivisionInputItems = mapDataToInputItems(
              response?.data?.headDivisions,
              'headDivisionId',
              'headDivisionName'
            )?.filter((x: any) => x.value);
            dispatch(
              addListInputItems({
                inputItems: headDivisionInputItems,
                key: ListInputItemOptions.headDivisions,
              })
            );
            const customerInputItems = mapDataToInputItems(
              response?.data?.customers,
              'customerId',
              'customerName'
            )?.filter((x: any) => x.value);
            dispatch(
              addListInputItems({
                inputItems: customerInputItems,
                key: ListInputItemOptions.cfaCustomers,
              })
            );

            const getStatus = (status: string) => {
              switch (status) {
                case OrderStatusEnum.SUBMITTED_BY_CUSTOMER:
                  return OrderStatusEnumVal.SubmittedByCustomer;
                case OrderStatusEnum.APPROVED:
                  return OrderStatusEnumVal.Approved;
                case OrderStatusEnum.WAITING_FOR_CONFIRMATION:
                  return OrderStatusEnumVal.WaitingForCNF;
                default:
                  return _.startCase(_.camelCase(status));
              }
            };

            const statuses = response.data.status;
            const statusInputItems = statuses
              .map((value) => {
                return {
                  id: value?.status,
                  value: getStatus(value?.status),
                  selected: false,
                };
              })
              .filter(
                (x) => !(x.id === 'Submitted' || x.id === 'ORDER_SUBMITTED')
              );
            dispatch(
              addListInputItems({
                inputItems: statusInputItems,
                key: ListInputItemOptions.orderStatus,
              })
            );
          })
          .catch((error) => console.log(error));
      },
    }),
    listPoOrders: builder.mutation<
      PoListOrderResponse,
      {
        body: PoListOrderRequest;
        workspaceId: string;
        dispatchFilters?: boolean;
      }
    >({
      query: (args) => ({
        url: `hub/commerce-v2/trackPoFiles/${args.workspaceId}?sellerWorkspaceId=${args.workspaceId}`,
        method: 'POST',
        body: args.body,
      }),
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled
          .then((response) => {
            if (request?.dispatchFilters) {
              const mapDataToInputItems = (
                data: any,
                idKey: any,
                valueKey: any
              ) =>
                data?.map((x: any) => ({
                  id: x[idKey],
                  value: x[valueKey],
                  selected: false,
                }));

              const divisionInputItems = mapDataToInputItems(
                response?.data?.summary?.divisions,
                'id',
                'name'
              );
              dispatch(
                addListInputItems({
                  inputItems: divisionInputItems,
                  key: ListInputItemOptions.divisions,
                })
              );

              const cfaInputItems = mapDataToInputItems(
                response?.data?.summary?.cfas,
                'fullFillmentLocationId',
                'cfaName'
              );
              dispatch(
                addListInputItems({
                  inputItems: cfaInputItems,
                  key: ListInputItemOptions.cfa,
                })
              );

              const getStatus = (status: string) => {
                switch (status) {
                  case OrderStatusEnum.SUBMITTED_BY_CUSTOMER:
                    return OrderStatusEnumVal.SubmittedByCustomer;
                  case OrderStatusEnum.APPROVED:
                    return OrderStatusEnumVal.Approved;
                  case OrderStatusEnum.WAITING_FOR_CONFIRMATION:
                    return OrderStatusEnumVal.WaitingForCNF;
                  default:
                    return _.startCase(_.camelCase(status));
                }
              };

              const statusInputItems = response?.data?.summary?.orderStates
                .split(',')
                .map((status) => ({
                  id: status,
                  value: getStatus(status),
                  selected: false,
                }));
              dispatch(
                addListInputItems({
                  inputItems: statusInputItems,
                  key: ListInputItemOptions.orderStatus,
                })
              );
            }
          })
          .catch((error) => console.log(error));
      },
    }),
    listCart: builder.query<
      PoListOrderResponse,
      { body: PoListOrderRequest; workspaceId: string }
    >({
      query: (args) => ({
        url: `hub/commerce-v2/poFiles/${args.workspaceId}?sellerWorkspaceId=${args.workspaceId}`,
        method: 'GET',
        params: args.body,
      }),
      providesTags: ['ActiveOrder'],
      forceRefetch({ currentArg, previousArg }) {
        return currentArg?.workspaceId !== previousArg?.workspaceId;
      },
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled
          .then(() => {
            dispatch(
              ordersApi.endpoints.cartSummary.initiate({
                sellerWorkspaceId: request.workspaceId,
                customerId: request.body.customerId,
              })
            );
          })
          .catch((x) => {
            console.error(x);
          });
      },
    }),
    getOrderDetail: builder.query<
      CreateOrderResponse,
      { workspaceId: string; orderId: number }
    >({
      query: (args) => ({
        url: `hub/commerce-v2/orders/${args.workspaceId}/${args.orderId}?includeInvoice=true&includePromotionData=true&sellerWorkspaceId=${args.workspaceId}`,
        method: 'GET',
      }),
    }),
    getOrderDetails: builder.mutation<
      CreateOrderResponse,
      {
        workspaceId: string;
        orderId: number;
        dispatchFilters: boolean;
        body: any;
      }
    >({
      query: (args) => ({
        url: `hub/commerce-v2/orders/details/${args.workspaceId}/${args.orderId}?includeInvoice=true?sellerWorkspaceId=${args.workspaceId}`,
        method: 'POST',
        body: args.body,
      }),
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled
          .then((response) => {
            if (request?.dispatchFilters) {
              const mapDataToInputItems = (
                data: any,
                idKey: any,
                valueKey: any
              ) =>
                data?.map((x: any) => ({
                  id: x[idKey],
                  value: x[valueKey],
                  selected: false,
                }));

              const divisionInputItems = mapDataToInputItems(
                response?.data?.divisions,
                'divisionId',
                'divisionName'
              )?.filter((x: any) => x.value);
              dispatch(
                addListInputItems({
                  inputItems: divisionInputItems,
                  key: ListInputItemOptions.divisions,
                })
              );
            }
          })
          .catch((error) => console.log(error));
      },
    }),
    getCustomerMetadata: builder.query<
      CustomerMetadataResponse,
      { workspaceId: string; params: CustomerMetadataRequest }
    >({
      query(args) {
        return {
          url: `commerce/customer/metadata/${args.workspaceId}?sellerWorkspaceId=${args.workspaceId}`,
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
        url: `hub/commerce-v2/productVariant/${args.workspaceId}?sellerWorkspaceId=${args.workspaceId}`,
        method: 'POST',
        body: args.body,
      }),
    }),
    getActiveOrder: builder.query<
      ActiveOrder,
      { sellerWorkspaceId: string; customerInviteId: string }
    >({
      query: (args) => ({
        url: `hub/commerce-v2/orders/active/order/${args.sellerWorkspaceId}?customerId=${args.customerInviteId}&sellerWorkspaceId=${args.sellerWorkspaceId}`,
        method: 'GET',
      }),
      providesTags: ['ActiveOrder'],
    }),
    deletePoFile: builder.mutation<DeletePoFileResponse, DeletePoFileRequest>({
      query: (args) => {
        const { workspaceId, ...otherParams } = args;
        return {
          url: `hub/commerce-v2/poFile/${workspaceId}?sellerWorkspaceId=${args.workspaceId}`,
          method: 'DELETE',
          body: otherParams,
        };
      },
      invalidatesTags: ['ActiveOrder'],
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled
          .then(() => {
            dispatch(
              ordersApi.endpoints.listCart.initiate({
                body: {
                  customerId: request.customerId,
                  includeActiveOrders: true,
                  includeSummary: true,
                },
                workspaceId: request?.workspaceId,
              })
            );
            dispatch(
              ordersApi.endpoints.getTrackPODetails.initiate({
                body: {
                  pofileId: request.poFileId,
                  includeInCartItemsOnly: true,
                },
                workspaceId: request?.workspaceId,
              })
            );
            //dispatch(closeCartModal());
          })
          .catch((x) => {
            console.error(x);
          });
      },
    }),
    UpdateOrder: builder.mutation<
      CreateOrderResponse,
      { body: CreateOrderRequest[]; workspaceId: string }
    >({
      query: (args) => ({
        url: `hub/commerce-v2/orders/${args.workspaceId}?sellerWorkspaceId=${args.workspaceId}`,
        method: 'POST',
        body: args.body,
      }),
      invalidatesTags: ['ActiveOrder'],
    }),
    UpdateActiveOrderItem: builder.mutation<
      AddItemToActiveOrderResponse,
      {
        body: AddItemToActiveOrderRequest;
        sellerWorkspaceId: string;
        isDispatchPOFile?: boolean;
        isDispatchPODetail?: boolean;
      }
    >({
      query: (args) => ({
        url: `hub/commerce-v2/orders/additemtoactiveorder/${args.sellerWorkspaceId}?sellerWorkspaceId=${args.sellerWorkspaceId}`,
        method: 'POST',
        body: args.body,
      }),
      invalidatesTags: ['CartSummary'],
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled.then((response) => {
          if (response?.data) {
            //  for orders other than manual
            if (request.body.source !== 'manual') {
              dispatch(
                ordersApi.endpoints.getTrackPODetails.initiate({
                  workspaceId: request.sellerWorkspaceId ?? '',
                  body: {
                    pofileId: request.body.poFileId ?? '',
                    includeInCartItemsOnly: true,
                  },
                })
              )
                .unwrap()
                .then((response) => {
                  if (response) {
                    dispatch(updatePOFile({ response }));
                    dispatch(updateCurrentPoFile(response));
                  }
                });
              dispatch(
                ordersApi.endpoints.cartSummary.initiate({
                  sellerWorkspaceId: request.sellerWorkspaceId,
                  customerId: request.body.customerId,
                })
              );
            } else if (request?.isDispatchPOFile) {
              dispatch(
                ordersApi.endpoints.listCart.initiate(
                  {
                    workspaceId: request.sellerWorkspaceId ?? '',
                    body: {
                      customerId: request?.body.customerId ?? '',
                      includeActiveOrders: true,
                      includeSummary: true,
                    },
                  },
                  { forceRefetch: true }
                )
              );
            } else {
              dispatch(
                updatePOFileLine({
                  response: response.data,
                  request: request.body,
                  variantId: request.body.lines.map((x) => x.productVariantId),
                })
              );
              dispatch(
                ordersApi.endpoints.cartSummary.initiate({
                  sellerWorkspaceId: request.sellerWorkspaceId,
                  customerId: request.body.customerId,
                })
              );
            }
          }
        });
      },
    }),
    deleteFromActiveOrder: builder.mutation<
      { error: string[]; msg: string },
      DeleteLinesRequest
    >({
      query(arg) {
        const { sellerWorkspaceId } = arg;
        return {
          url: `hub/commerce-v2/orders/deleteLines/${sellerWorkspaceId}?sellerWorkspaceId=${sellerWorkspaceId}`,
          method: 'POST',
          body: arg,
        };
      },
      invalidatesTags: ['ActiveOrder'],
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled
          .then(() => {
            if (request.poFileId) {
              dispatch(
                ordersApi.endpoints.getTrackPODetails.initiate({
                  body: {
                    pofileId: request.poFileId,
                    includeInCartItemsOnly: true,
                  },
                  workspaceId: request?.sellerWorkspaceId,
                })
              );
            }
            //dispatch(closeCartModal());
          })
          .catch((x) => {
            console.error(x);
          });
      },
    }),
    getLatestOrdersDetails: builder.query<
      LatestOrderDetailsResponse,
      LatestOrderDetailsRequest
    >({
      query(args) {
        return {
          url: `commerce/orders/view/latest`,
          method: 'GET',
          params: args,
        };
      },
    }),
    sumbitCartOrder: builder.mutation<
      AddItemToActiveOrderResponse,
      {
        customerId: string;
        sellerWorkspaceId: string;
      }
    >({
      query: (args) => ({
        url: `hub/commerce-v2/orders/checkout/${args.sellerWorkspaceId}?sellerWorkspaceId=${args.sellerWorkspaceId}`,
        method: 'POST',
        body: {
          customerId: args.customerId,
          sellerWorkspaceId: args.sellerWorkspaceId,
        },
      }),
      invalidatesTags: ['ActiveOrder'],
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled
          .then(() => {
            dispatch(
              ordersApi.endpoints.listCart.initiate({
                body: {
                  customerId: request.customerId,
                  includeActiveOrders: true,
                  includeSummary: true,
                },
                workspaceId: request?.sellerWorkspaceId,
              })
            );
            //dispatch(closeCartModal());
          })
          .catch((x) => {
            console.error(x);
          });
      },
    }),
    checkoutOrders: builder.mutation<
      { status: string; statusCode: number; orders: CheckoutOrder[] },
      OrderCheckoutRequest
    >({
      query(arg) {
        const { sellerWorkspaceId } = arg;
        return {
          url: `hub/commerce-v2/orders/checkout/${sellerWorkspaceId}?sellerWorkspaceId=${sellerWorkspaceId}`,
          method: 'POST',
          body: arg,
        };
      },
      invalidatesTags: ['ActiveOrder'],
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled
          .then(() => {
            dispatch(
              ordersApi.endpoints.listCart.initiate({
                body: {
                  customerId: request.customerId,
                  includeActiveOrders: true,
                  includeSummary: true,
                },
                workspaceId: request?.sellerWorkspaceId,
              })
            );
            // dispatch(toggleCartModal());
            // dispatch(closeExtendedCartModal());
            // dispatch(closeCartModal());
          })
          .catch((x) => {
            console.error(x);
          });
      },
    }),
    uploadOrderFile: builder.mutation<
      UploadOrderFileResponse[],
      {
        principalWorkspaceId: string;
        params: UploadOrderFileRequest;
        body: FormData;
      }
    >({
      query: (args) => ({
        url: `hub/commerce-v2/poFile/upload/${args.principalWorkspaceId}?sellerWorkspaceId=${args.principalWorkspaceId}`,
        method: 'POST',
        params: args.params,
        body: args.body,
      }),
    }),
    manualProductMapping: builder.mutation<
      ManualProductMappingResponse,
      {
        inviteId: string;
        body: ManualProductMappingRequest;
      }
    >({
      query: (args) => ({
        url: `/hub/commerce-v2/poFile/map/${args.inviteId}?sellerWorkspaceId=${args.body.workspaceId}`,
        method: 'POST',
        body: args.body,
      }),
    }),
    getTrackPODetails: builder.mutation<
      PoOrderDetailsResponse,
      TrackPODetailsRequest
    >({
      query: (args) => ({
        url: `hub/commerce-v2/pofiles/details/${args.workspaceId}?includePromotionData=true&sellerWorkspaceId=${args.workspaceId}`,
        method: 'POST',
        body: args.body,
      }),
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled
          .then((response) => {
            // adding filters option
            if (request?.dispatchFilters) {
              const mapDataToInputItems = (
                data: any,
                idKey: any,
                valueKey: any
              ) =>
                data?.map((x: any) => ({
                  id: x[idKey],
                  value: x[valueKey],
                  selected: false,
                }));

              const divisionInputItems = mapDataToInputItems(
                response?.data?.divisions,
                'divisionId',
                'divisionName'
              );
              dispatch(
                addListInputItems({
                  inputItems: divisionInputItems,
                  key: ListInputItemOptions.divisions,
                })
              );

              const statusInputItems = Object.entries(
                response?.data?.allStatus ?? {}
              ).map(([value, id]) => ({
                id,
                value,
                selected: false,
              }));

              dispatch(
                addListInputItems({
                  inputItems: statusInputItems,
                  key: ListInputItemOptions.orderStatus,
                })
              );
            }

            if (request.body.includeInCartItemsOnly) {
              dispatch(updateCurrentPoFile(response?.data));
            }
          })
          .catch((error) => console.log(error));
      },
    }),
    downloadPODetails: builder.query<
      string,
      { poFileId: string; workspaceId: string }
    >({
      query(args) {
        return {
          url: `poFile/download/${args.workspaceId}?pofileId=${args.poFileId}&sellerWorkspaceId=${args.workspaceId}`,
          method: 'GET',
          responseHandler: (response) => response.text(),
        };
      },
    }),
    downloadOrderDetails: builder.query<
      string,
      { orderId: string; workspaceId: string; customerId: string }
    >({
      query(args) {
        return {
          url: `order/download/${args.workspaceId}?orderId=${args.orderId}&downloadContentType=CSV&customerId=${args.customerId}&sellerWorkspaceId=${args.workspaceId}`,
          method: 'GET',
          responseHandler: (response) => response.text(),
        };
      },
    }),
    downloadOrderInvoice: builder.mutation<
      string,
      {
        workspaceId: string;
        body: DownloadOrderInvoiceRequest;
        allInvoices?: boolean;
      }
    >({
      query(args) {
        return {
          url: `invoiceservice/invoices/download/${args.workspaceId}`,
          method: 'POST',
          body: args.body,
          responseHandler: (response) => response.text(),
        };
      },
    }),
    downloadOrderData: builder.query<string, DownloadOrderRequest>({
      query(args) {
        const { workspaceId, ...otherParams } = args;
        return {
          url: `orders/download/${args.workspaceId}`,
          method: 'GET',
          params: otherParams,
          responseHandler: (response) => response.blob(),
        };
      },
    }),
    cartSummary: builder.mutation<
      CartSummary,
      { sellerWorkspaceId: string; customerId: string }
    >({
      query: (args) => ({
        url: `hub/commerce-v2/poFiles/summary/${args.sellerWorkspaceId}?customerId=${args.customerId}&sellerWorkspaceId=${args.sellerWorkspaceId}`,
        method: 'GET',
      }),
    }),
    orderSchemeSummary: builder.mutation<
      OrderSchemeSummaryRepsonse,
      OrderSchemeSummaryRequest
    >({
      query: (args) => ({
        url: `/hub/commerce-v2/orders/order-scheme-summary/${args.workspaceId}?customerId=${args.customerId}&sellerWorkspaceId=${args.workspaceId}`,
        method: 'POST',
        body: args.body,
      }),
    }),
  }),
});

export const {
  useAddItemsToOrderMutation,
  useGetFulfillmentLocationsQuery,
  useLazyGetFulfillmentLocationsQuery,
  useListOrdersMutation,
  useLazyGetOrderDetailQuery,
  useCreateOrUpdateOrderMutation,
  useLazyGetCustomerMetadataQuery,
  useGetProductsDetailsMutation,
  useLazyGetLatestOrdersDetailsQuery,
  useGetLatestOrdersDetailsQuery,
  useUpdateOrderMutation,
  useLazyGetActiveOrderQuery,
  useUpdateActiveOrderItemMutation,
  useSumbitCartOrderMutation,
  useUploadOrderFileMutation,
  useListPoOrdersMutation,
  useLazyListCartQuery,
  useCheckoutOrdersMutation,
  useManualProductMappingMutation,
  useGetOrderDetailsMutation,
  useGetTrackPODetailsMutation,
  useDeletePoFileMutation,
  useLazyDownloadPODetailsQuery,
  useLazyDownloadOrderDetailsQuery,
  useDownloadOrderInvoiceMutation,
  useLazyDownloadOrderDataQuery,
  useDeleteFromActiveOrderMutation,
  useOrdersFiltersMutation,
  useOrderSchemeSummaryMutation,
} = ordersApi;
