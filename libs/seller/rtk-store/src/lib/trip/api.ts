import { Api } from '../api';
import {
  TripCheckinRequest,
  TripCheckoutRequest,
  TripClockinRequest,
  TripClockinResponse,
  TripClockoutRequest,
  TripClockoutResponse,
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
  }),
});

export const {
  useTripClockinMutation,
  useTripClockoutMutation,
  useTripCheckinMutation,
  useTripCheckoutMutation,
} = tripApi;
