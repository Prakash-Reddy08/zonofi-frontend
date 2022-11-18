import _, { method } from 'lodash';
import moment from 'moment';
import { Api } from '../api';
import {
  CustomerLedgerRequest,
  CustomerLedgerResponse,
  Ledger,
  LedgerList,
  LedgerTransactions,
  LedgerRequest,
  LedgerSummary,
} from './model';

export const ledgerApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getCustomerLedger: builder.mutation<
      CustomerLedgerResponse,
      CustomerLedgerRequest
    >({
      query(CustomerLedgerRequest: CustomerLedgerRequest) {
        return {
          url: `invoiceservice/partyAccountBook/list`,
          method: 'GET',
          params: CustomerLedgerRequest,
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
    getLedgerTransactions: builder.query<
      LedgerList[],
      { workspaceId: string; params: LedgerRequest }
    >({
      query(arg) {
        return {
          url: `ledgers/transactions/${arg.workspaceId}`,
          method: 'GET',
          params: arg.params,
        };
      },
      transformResponse: (response: LedgerTransactions) => {
        const ledgerItems = response.records;
        const descLedgerItems = _.orderBy(
          ledgerItems,
          ['postingDate'],
          ['desc']
        );
        const groupedLedgerItems = _.groupBy(descLedgerItems, (item) => {
          return moment(item.postingDate).format('DD MMMM, YYYY');
        });
        const ledgerItemArray: LedgerList[] = [];
        Object.entries(groupedLedgerItems).map(([key, value]) => {
          ledgerItemArray.push({
            title: key,
            data: value,
          });
        });
        return ledgerItemArray;
      },
    }),
    getLedgerSummary: builder.query<
      LedgerSummary,
      { workspaceId: string; params: LedgerRequest }
    >({
      query(arg) {
        return {
          url: `ledgers/summary/${arg.workspaceId}`,
          method: 'GET',
          params: arg.params,
        };
      },
    }),
  }),
  overrideExisting: true,
});

export const {
  // useLazyGetCustomerLedgerQuery,
  useGetCustomerLedgerMutation,
  useLazyGetPartyLedgerQuery,
  useLazyGetLedgerTransactionsQuery,
  useLazyGetLedgerSummaryQuery,
} = ledgerApi;
