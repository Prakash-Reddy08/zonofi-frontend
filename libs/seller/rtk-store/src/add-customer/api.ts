import { Api } from '../api';
import {
  AddCustomerRequest,
  AddCustomerResponse,
  CountriesList,
  StatesList,
} from './model';

export const addCustomerApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    addCustomerDetails: builder.mutation<
      AddCustomerResponse,
      AddCustomerRequest
    >({
      query(params) {
        return {
          url: `send/principalinvites`,
          method: 'POST',
          body: params,
        };
      },
    }),
    getCountriesList: builder.query<CountriesList, void>({
      query() {
        return {
          url: `countries`,
          method: 'GET',
        };
      },
    }),
    getStatesList: builder.query<StatesList, void>({
      query() {
        return {
          url: `states`,
          method: 'GET',
        };
      },
    }),
  }),
});

export const {
  useAddCustomerDetailsMutation,
  useGetCountriesListQuery,
  useGetStatesListQuery,
} = addCustomerApi;
