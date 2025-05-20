import { zonoApi } from '../api';
import {
  VisitResponse,
  VisitRequestParams,
  RecordCheckInResponse,
  RecordCheckInRequest,
  RecordEngagementResponse,
  RecordEngagementRequest,
} from './visit-model';

export const visitApi = zonoApi.injectEndpoints({
  endpoints: (builder) => ({
    getVisits: builder.mutation<VisitResponse[], VisitRequestParams>({
      query: (VisitRequestParams) => ({
        url: `visit`,
        method: 'GET',
        params: VisitRequestParams,
      }),
    }),
    recordVisit: builder.mutation<RecordCheckInResponse, RecordCheckInRequest>({
      query: (RecordCheckInRequest) => ({
        url: `visit`,
        method: 'POST',
        body: RecordCheckInRequest,
      }),
      invalidatesTags: ['Visits'],
    }),
    recordEngagement: builder.mutation<
      RecordEngagementResponse,
      RecordEngagementRequest
    >({
      query: (RecordEngagementRequest) => ({
        url: `/hub/communication-v2/api/communicate/engagement`,
        method: 'POST',
        body: RecordEngagementRequest,
      }),
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetVisitsMutation,
  useRecordVisitMutation,
  useRecordEngagementMutation,
} = visitApi;
