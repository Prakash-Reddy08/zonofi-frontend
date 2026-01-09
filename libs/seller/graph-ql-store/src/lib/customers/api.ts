import {
  TurnoverCustomersRequest,
  TurnoverCustomersResponse,
  TurnoverCustomerDetailsRequest,
  TurnoverCustomerDetailsResponse,
  TurnoverCustomerSchemesRequest,
  TurnoverCustomerSchemesResponse,
  TurnoverCustomerInvoicesRequest,
  TurnoverCustomerInvoicesResponse,
} from './model';
import { Api } from '../api/root-api';

export const CustomersApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getTurnoverCustomers: builder.query<
      TurnoverCustomersResponse,
      TurnoverCustomersRequest
    >({
      query: (arg) => {
        return {
          url: 'turnover-schemes/graphql',
          operation: 'query',
          params: { sellerWorkspaceId: arg.sellerWorkspaceId },
          request: arg.query,
        };
      },
    }),

    getTurnoverCustomerDetails: builder.query<
      TurnoverCustomerDetailsResponse,
      TurnoverCustomerDetailsRequest
    >({
      query: (arg) => {
        return {
          url: 'turnover-schemes/graphql',
          operation: 'query',
          params: { sellerWorkspaceId: arg.sellerWorkspaceId },
          request: arg.query,
        };
      },
    }),

    getTurnoverCustomerSchemes: builder.query<
      TurnoverCustomerSchemesResponse,
      TurnoverCustomerSchemesRequest
    >({
      query: (arg) => {
        return {
          url: 'turnover-schemes/graphql',
          operation: 'query',
          params: { sellerWorkspaceId: arg.sellerWorkspaceId },
          request: arg.query,
        };
      },
    }),

    getTurnoverCustomerInvoices: builder.query<
      TurnoverCustomerInvoicesResponse,
      TurnoverCustomerInvoicesRequest
    >({
      query: (arg) => {
        return {
          url: 'turnover-schemes/graphql',
          operation: 'query',
          params: { sellerWorkspaceId: arg.sellerWorkspaceId },
          request: arg.query,
        };
      },
    }),
  }),
});

export const {
  useGetTurnoverCustomersQuery,
  useLazyGetTurnoverCustomersQuery,
  useGetTurnoverCustomerDetailsQuery,
  useLazyGetTurnoverCustomerDetailsQuery,
  useGetTurnoverCustomerSchemesQuery,
  useLazyGetTurnoverCustomerSchemesQuery,
  useGetTurnoverCustomerInvoicesQuery,
  useLazyGetTurnoverCustomerInvoicesQuery,
} = CustomersApi;
