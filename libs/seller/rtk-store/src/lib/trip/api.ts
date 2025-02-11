import { Api } from '../api';
import {
  TripCheckinRequest,
  TripCheckoutRequest,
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
          url: `orgs/api/visit/check-out`,
          method: 'POST',
          params: arg.params,
          body: arg.body,
        };
      },
    }),
  }),
});

export const { useTripCheckinMutation, useTripCheckoutMutation } = tripApi;
