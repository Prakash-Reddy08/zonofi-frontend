import { Api } from '../api';
import { Customer } from '../invoice';
import {
  CustomerLedgerSummaryRequest,
  CustomerLedgerSummaryResponse,
  CustomerLedgerRequest,
  CustomerLedgerResponse,
} from './model';

export const ledgerApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getCustomerLedger: builder.query<
      CustomerLedgerResponse,
      CustomerLedgerRequest
    >({
      query(params: CustomerLedgerRequest) {
        return {
          url: 'invoiceservice/partyAccountBook/list',
          method: 'GET',
          params: params,
        };
      },
    }),
  }),
});

export const { useLazyGetCustomerLedgerQuery } = ledgerApi;
