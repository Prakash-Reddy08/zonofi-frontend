import { zonoApi } from '../api';
import {
  CustomerLedgerRequest,
  CustomerLedgerResponse,
  GetLedgerTrailBalanceSummaryRequest,
  GetLedgerTrailBalanceSummaryResponse,
} from './ledger-model';

export const ledgerApi = zonoApi.injectEndpoints({
  endpoints: (builder) => ({
    getCustomerLedger: builder.query<
      CustomerLedgerResponse,
      CustomerLedgerRequest
    >({
      query(customerLedgerRequest: CustomerLedgerRequest) {
        return {
          url: `invoiceservice/partyAccountBook/list`,
          method: 'GET',
          params: customerLedgerRequest,
        };
      },
    }),
    getLedgerTrailBalanceSummary: builder.query<
      GetLedgerTrailBalanceSummaryResponse,
      GetLedgerTrailBalanceSummaryRequest
    >({
      query(arg) {
        return {
          url: `invoiceservice/trial-balance/summary/${arg?.sellerWorkspaceId}`,
          method: 'GET',
          params: arg,
        };
      },
    }),
  }),
});

export const {
  useLazyGetCustomerLedgerQuery,
  useLazyGetLedgerTrailBalanceSummaryQuery,
} = ledgerApi;
