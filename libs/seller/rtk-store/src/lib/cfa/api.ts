import { Api } from '../api';
import {
  CfaCustomer,
  CfaCustomerRequest,
  CfaUpdateRequest,
  CfaResponse,
  CfaRequest,
  LocationDetails,
  State,
  CfaTeamMember,
  AssignCustomerResponse,
  AssignRequest,
  Country,
} from './model';

export const cfaApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    updateCfa: builder.mutation<void, CfaUpdateRequest>({
      query(arg) {
        const { fulfillmentLocationId, ...params } = arg;
        return {
          url: `fulfillment-locations/${fulfillmentLocationId}`,
          method: 'PATCH',
          body: params,
        };
      },
    }),
    getCfaCustomers: builder.query<CfaCustomer[], CfaCustomerRequest>({
      query(arg) {
        return {
          url: `fulfillment-locations/customers`,
          method: 'GET',
          params: arg,
        };
      },
    }),
    getCfaTeamMembers: builder.query<CfaTeamMember[], CfaCustomerRequest>({
      query(arg) {
        return {
          url: `fulfillment-locations/team-members`,
          method: 'GET',
          params: arg,
        };
      },
    }),
    getAllLocations: builder.query<CfaResponse, CfaRequest>({
      query(arg) {
        const { workspaceId, ...params } = arg;
        return {
          url: `fulfillment-locations/${workspaceId}`,
          method: 'GET',
          params: params,
        };
      },
    }),
    getLocationDetailsById: builder.query<
      { cfa: LocationDetails; status: string; statusCode: number },
      string
    >({
      query(arg) {
        return {
          url: `fulfillment-location/${arg}`,
          method: 'GET',
        };
      },
    }),
    getAllStates: builder.query<State[], void>({
      query() {
        return { url: 'states', method: 'GET' };
      },
    }),
    getAllCountries: builder.query<Country[], void>({
      query() {
        return {
          url: `countries`,
          method: 'GET',
        };
      },
    }),
    createCfa: builder.mutation<LocationDetails, CfaUpdateRequest>({
      query(arg) {
        {
          return {
            url: 'fulfillment-locations',
            method: 'POST',
            body: arg,
          };
        }
      },
    }),
    assignCustomerToCfa: builder.mutation<
      AssignCustomerResponse,
      AssignRequest
    >({
      query(arg) {
        {
          return {
            url: `fulfillment-locations/customer`,
            method: 'POST',
            body: arg,
          };
        }
      },
    }),
    assignTeamMemberToCfa: builder.mutation<CfaResponse, AssignRequest>({
      query(arg) {
        {
          return {
            url: `fulfillment-locations/team-member/add`,
            method: 'POST',
            body: arg,
          };
        }
      },
    }),
  }),
});

export const {
  useLazyGetAllLocationsQuery,
  useLazyGetCfaCustomersQuery,
  useUpdateCfaMutation,
  useLazyGetLocationDetailsByIdQuery,
  useGetAllStatesQuery,
  useCreateCfaMutation,
  useLazyGetCfaTeamMembersQuery,
  useAssignCustomerToCfaMutation,
  useAssignTeamMemberToCfaMutation,
  useGetAllCountriesQuery,
} = cfaApi;
