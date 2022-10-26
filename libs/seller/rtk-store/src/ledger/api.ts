import { Api } from '../api';
import { CustomerLedgerRequest, CustomerLedgerResponse, Ledger } from './model';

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
    getPartyLedger: builder.query<Ledger, { workspaceId: string }>({
      query(args) {
        return {
          url: `ledgers/party/${args.workspaceId}`,
          method: 'GET',
        };
      },
    }),
  }),
  overrideExisting: true,
});

export const { useLazyGetCustomerLedgerQuery, useLazyGetPartyLedgerQuery } =
  ledgerApi;
