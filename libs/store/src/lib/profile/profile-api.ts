
import { zonoApi } from '../api';
import { CashbackLedgerResponse, CoinsTransactionsResponse } from './profile-model';


export const profileApi = zonoApi.injectEndpoints({
  endpoints: (builder) => ({
    getUserCoinsTransactions: builder.query<
    CoinsTransactionsResponse,
    void
    >({
      query: () => {
        return {
          url: 'rewards/history?type=coins',
          method: 'GET',
        };
      },
      providesTags: ['Profile'],
    }),
    getUserCashbackLedgerTransactions: builder.query<
    CashbackLedgerResponse,
    void
    >({
      query: () => {
        return {
          url: 'rewards/history?type=cashback',
          method: 'GET',
        };
      },
      providesTags: ['Profile'],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetUserCashbackLedgerTransactionsQuery,
  useGetUserCoinsTransactionsQuery,
} = profileApi;
