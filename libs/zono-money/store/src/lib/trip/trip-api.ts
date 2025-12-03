import { zonoApi } from '../api';
import {
  TripCheckinRequest,
  TripCheckoutRequest,
  TripClockinRequest,
  TripClockinResponse,
  TripClockoutRequest,
  TripClockoutResponse,
  TripVisitResponse,
} from './trip-model';

export const tripApi = zonoApi.injectEndpoints({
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
      invalidatesTags: ['trip-clockout'],
    }),
  }),
});

export const {
  useTripClockinMutation,
  useTripClockoutMutation,
  useTripCheckinMutation,
  useTripCheckoutMutation,
} = tripApi;
