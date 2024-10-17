import { Api } from '../api';
import {
  VisitResponse,
  VisitRequestParams,
  RecordCheckInResponse,
  RecordCheckInRequest,
  VisitCustomerRes,
  VisitCustomerReq,
} from './visit-model';

export const visitApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getVisits: builder.query<VisitResponse[], VisitRequestParams>({
      query: (VisitRequestParams) => ({
        url: `visit`,
        method: 'GET',
        params: VisitRequestParams,
      }),
    }),
    recordVisit: builder.mutation<RecordCheckInResponse, RecordCheckInRequest>({
      query: (args) => {
        return {
          url: `hub/orgs/api/visit/${args.params.sellerWorkspaceId}`,
          method: 'POST',
          params: args.params,
          body: args.body,
        };
      },
    }),
    customerVisit: builder.query<VisitCustomerRes, VisitCustomerReq>({
      query: (args) => {
        const newArgs = { ...args, random: Math.random() };
        return {
          url: `hub/orgs/api/visit/${args.sellerWorkspaceId}`,
          method: 'GET',
          params: newArgs,
        };
      },
    }),
  }),
  overrideExisting: true,
});

export const {
  useLazyGetVisitsQuery,
  useGetVisitsQuery,
  useRecordVisitMutation,
  useLazyCustomerVisitQuery,
} = visitApi;
