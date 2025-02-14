import { Api } from '../api';
import {
  TripCheckinRequest,
  TripCheckoutRequest,
  TripClockInHistoryRequest,
  TripClockInHistoryResponse,
  TripClockinRequest,
  TripClockinResponse,
  TripClockoutRequest,
  TripClockoutResponse,
  TripStockCreateRequest,
  TripStockCreateResponse,
  TripStockListRequest,
  TripStockListResponse,
  TripVisitResponse,
} from './model';

export const tripApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    tripCheckin: builder.mutation<TripVisitResponse, TripCheckinRequest>({
      query(arg) {
        return {
          url: `hub/orgs/api/visit/check-in`,
          method: 'POST',
          params: arg.params,
          body: arg.body,
        };
      },
    }),
    tripCheckout: builder.mutation<TripVisitResponse, TripCheckoutRequest>({
      query(arg) {
        return {
          url: `hub/orgs/api/visit/check-out`,
          method: 'POST',
          params: arg.params,
          body: arg.body,
        };
      },
    }),
    tripClockin: builder.mutation<TripClockinResponse, TripClockinRequest>({
      query(arg) {
        return {
          url: 'hub/orgs/api/trip/clock-in',
          method: 'POST',
          params: arg.params,
          body: arg.body,
        };
      },
    }),
    tripClockout: builder.mutation<TripClockoutResponse, TripClockoutRequest>({
      query(arg) {
        return {
          url: 'hub/orgs/api/trip/clock-out',
          method: 'POST',
          params: arg.params,
          body: arg.body,
        };
      },
    }),
    tripStockList: builder.query<TripStockListResponse, TripStockListRequest>({
      query(arg) {
        return {
          url: 'hub/orgs/api/trip-stock',
          method: 'GET',
          params: arg,
        };
      },
    }),
    tripStockCreate: builder.mutation<
      TripStockCreateResponse,
      TripStockCreateRequest
    >({
      query(arg) {
        const { sellerWorkspaceId, productList } = arg;
        return {
          url: `hub/orgs/api/trip-stock/${sellerWorkspaceId}`,
          method: 'POST',
          params: {
            sellerWorkspaceId,
          },
          body: productList,
        };
      },
    }),
    tripClockInHistory: builder.query<
      TripClockInHistoryResponse,
      TripClockInHistoryRequest
    >({
      query(arg) {
        return {
          url: 'hub/orgs/api/trip',
          method: 'GET',
          params: arg,
          headers: {
            'Cache-control': 'no-cache',
          },
        };
      },
    }),
  }),
});

export const {
  useTripClockinMutation,
  useTripClockoutMutation,
  useTripCheckinMutation,
  useTripCheckoutMutation,
  useLazyTripStockListQuery,
  useTripStockCreateMutation,
  useLazyTripClockInHistoryQuery,
} = tripApi;
