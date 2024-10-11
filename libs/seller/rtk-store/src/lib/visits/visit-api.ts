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
        const { workspaceId } = args;
        return {
          url: `visit`,
          method: 'POST',
          params: { workspaceId },
          body: args,
        };
      },
    }),
    customerVisit: builder.query<VisitCustomerRes, VisitCustomerReq>({
      query: (args) => {
        return {
          url: 'hub/orgs/api/visit',
          method: 'GET',
          params: args,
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
