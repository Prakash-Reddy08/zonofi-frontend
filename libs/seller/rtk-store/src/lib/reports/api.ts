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
        return {
          url: `dna-report/on-time-in-full/absolute-orders/${arg.workspaceId}`,
          method: 'POST',
          body: arg,
        };
      },
    }),
    generateOtifRecivedOrdersReport: builder.mutation<
      OtifReceviedOrdersDetailResponse,
      OtifDetailsRequest
    >({
      query(arg) {
        return {
          url: `on-time-in-full/received-orders/${arg.workspaceId}`,
          method: 'POST',
          body: arg,
        };
      },
    }),
    generateOtifOrderFulfilmentReport: builder.mutation<
      OtifOrderFulfilmentDetailResponse,
      OtifDetailsRequest
    >({
      query(arg) {
        return {
          url: `on-time-in-full/order-fulfilment/${arg.workspaceId}`,
          method: 'POST',
          body: arg,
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
