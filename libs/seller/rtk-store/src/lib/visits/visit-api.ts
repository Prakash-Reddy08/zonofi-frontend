import moment from 'moment';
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
import { updateTodayVisitedCustomerIds } from './visit-slice';

export const visitApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getVisits: builder.query<VisitCustomerRes, VisitCustomerReq>({
      query: (args) => {
        const newArgs = { ...args, random: Math.random() };
        return {
          url: `hub/reports/api/v1/salesmen-detail-report/${args.sellerWorkspaceId}`,
          method: 'GET',
          params: newArgs,
        };
      },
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
          url: `hub/reports/api/v1/salesmen-detail-report/${args.sellerWorkspaceId}`,
          method: 'GET',
          params: newArgs,
        };
      },
      onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled
          .then((response) => {
            if (
              !request.customerId &&
              moment(moment().format('YYYY-MM-DD')).isBetween(
                moment(request.startDate),
                moment(request.endDate),
                undefined,
                '[]'
              )
            ) {
              const visitedCustomerIds = response.data.visits
                .filter(
                  (visit) =>
                    moment(visit.visitedDateTime).format('YYYY-MM-DD') ===
                    moment().format('YYYY-MM-DD')
                )
                .map(
                  (visit) => visit?.customerId || visit?.customerDetails?.id
                );
              dispatch(
                updateTodayVisitedCustomerIds({
                  append: false,
                  payload: visitedCustomerIds,
                })
              );
            }
          })
          .catch((error) => console.log('visit error', error));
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
