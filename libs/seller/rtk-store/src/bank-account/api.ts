import { sellerApi } from '../api';

import { GetBankAccountResponse } from './model';

export const bankAccountApi = sellerApi.injectEndpoints({
  endpoints: (builder) => ({
    getBankAccounts: builder.query<
      GetBankAccountResponse,
      { id: string; isUsedForCashBack: boolean }
    >({
      query: (arg) => ({
        url: `invoiceservice/bankaccount/${arg.id}?isUsedForCashBack=${arg.isUsedForCashBack}`,
        method: 'GET',
      }),
      providesTags: ['BankAccount'],
    }),
  }),
  overrideExisting: true,
});

export const { useLazyGetBankAccountsQuery } = bankAccountApi;
