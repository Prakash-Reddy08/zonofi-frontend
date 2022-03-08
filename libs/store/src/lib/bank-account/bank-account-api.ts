import { CreateBankAccountRequest, CreateBankAccountResponse } from '.';
import { zonoApi } from '../api';
import { GetBankAccountResponse } from './bank-account-model';

export const bankAccountApi = zonoApi.injectEndpoints({
  endpoints: (builder) => ({
    createBankAccount: builder.mutation<
      CreateBankAccountResponse,
      CreateBankAccountRequest
    >({
      query: (bankAccountRequest) => {
        return {
          url: 'invoiceservice/bankaccount',
          body: bankAccountRequest,
          method: 'POST',
        };
      },
      invalidatesTags: ['BankAccount'],
    }),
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

export const { useCreateBankAccountMutation, useLazyGetBankAccountsQuery } =
  bankAccountApi;
