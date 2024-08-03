import { Api } from '../api';
import {
  VisitResponse,
  VisitRequestParams,
  RecordCheckInResponse,
  RecordCheckInRequest,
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
      query: (RecordCheckInRequest) => ({
        url: `visit`,
        method: 'POST',
        body: RecordCheckInRequest,
      }),
    }),
  }),
  overrideExisting: true,
});

export const {
  useLazyGetVisitsQuery,
  useGetVisitsQuery,
  useRecordVisitMutation,
} = visitApi;
