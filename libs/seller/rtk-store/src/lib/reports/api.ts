import { Api } from '../api/root-api';
import {
  OtifAbsoluteOrdersDetailResponse,
  OtifDetailsRequest,
  OtifReceviedOrdersDetailResponse,
  OtifOrderFulfilmentDetailResponse,
} from './model';

export const reportsApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    generateOtifAbsoluteOrdersReport: builder.mutation<
      OtifAbsoluteOrdersDetailResponse,
      OtifDetailsRequest
    >({
      query(arg) {
        const {workspaceId, ...otherParams} = arg
        return {
          url: `dna-report/on-time-in-full/absolute-orders/${workspaceId}`,
          method: 'POST',
          body: otherParams,
        };
      },
    }),
    generateOtifRecivedOrdersReport: builder.mutation<
      OtifReceviedOrdersDetailResponse,
      OtifDetailsRequest
    >({
      query(arg) {
        const {workspaceId, ...otherParams} = arg
        return {
          url: `on-time-in-full/received-orders/${workspaceId}`,
          method: 'POST',
          body: otherParams,
        };
      },
    }),
    generateOtifOrderFulfilmentReport: builder.mutation<
      OtifOrderFulfilmentDetailResponse,
      OtifDetailsRequest
    >({
      query(arg) {
        const {workspaceId, ...otherParams} = arg
        return {
          url: `on-time-in-full/order-fulfilment/${workspaceId}`,
          method: 'POST',
          body: otherParams,
        };
      },
    }),
  }),
});

export const {
  useGenerateOtifAbsoluteOrdersReportMutation,
  useGenerateOtifRecivedOrdersReportMutation,
  useGenerateOtifOrderFulfilmentReportMutation,
} = reportsApi;
