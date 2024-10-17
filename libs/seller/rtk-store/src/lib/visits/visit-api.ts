import { Api } from '../api';
import {
  VisitResponse,
  VisitRequestParams,
  RecordCheckInResponse,
  RecordCheckInRequest,
  VisitCustomerRes,
  VisitCustomerReq,
  CustomerLocationUpdateReq,
  CustomerLocationUpdateRes,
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
        const newArgs = { ...args, random: Math.random() };
        return {
          url: `hub/orgs/api/visit/${args.sellerWorkspaceId}`,
          method: 'GET',
          params: newArgs,
        };
      },
    }),
    customerLocationUpdate: builder.mutation<
      CustomerLocationUpdateRes,
      CustomerLocationUpdateReq
    >({
      query: (args) => {
        return {
          url: `hub/orgs/api/visit/${args.visitId}`,
          method: 'PUT',
          body: args.body,
          params: { sellerWorkspaceId: args.sellerWorkspaceId },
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
  useCustomerLocationUpdateMutation,
} = visitApi;
