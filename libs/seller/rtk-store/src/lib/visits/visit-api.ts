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
      query: (args) => {
        const { workspaceId, ...body } = args;
        return {
          url: `visit`,
          method: 'POST',
          params: { workspaceId },
          body: body,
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
} = visitApi;
