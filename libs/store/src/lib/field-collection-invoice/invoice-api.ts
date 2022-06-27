import { zonoApi } from '../api';
import {
  FCUserInvoiceDetailsRequestParams,
  FCUserInvoiceDetailsResponse
} from './invoice-model';

export const fieldCollectionInvoiceApi = zonoApi.injectEndpoints({
  endpoints: (build) => ({
    aggregatedInvoiceDetails: build.query<
      FCUserInvoiceDetailsResponse,
      FCUserInvoiceDetailsRequestParams
    >({
      query: (params) => {
        return {
          url: `invoiceservice/invoices/aggregated/${params.workspaceId}`,
          params: {
            teamMemberId: params.teamMemberId,
            customerGroupId: params.customerGroupId,
            startDate: params.startDate,
            endDate: params.endDate
          },
          method: 'GET'
        };
      }
    })
  })
});

export const { useLazyAggregatedInvoiceDetailsQuery } =
  fieldCollectionInvoiceApi;
