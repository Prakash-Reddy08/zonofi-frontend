import { sellerApi } from '../api';
import {
  DaybookDueByRouteRecordsRequest,
  DaybookDueByRouteRecordsResponse
} from './model';

export const daybookApi = sellerApi.injectEndpoints({
  endpoints: (builder) => ({
    getInvoiceDetailsBySeller: builder.query<
      DaybookDueByRouteRecordsResponse,
      DaybookDueByRouteRecordsRequest
    >({
      query(params: DaybookDueByRouteRecordsRequest) {
        return {
          url: `invoiceservice/invoiceBySeller`,
          method: 'GET',
          params: params
        };
      }
    })
  })
});

export const {
  useGetInvoiceDetailsBySellerQuery,
  useLazyGetInvoiceDetailsBySellerQuery
} = daybookApi;
