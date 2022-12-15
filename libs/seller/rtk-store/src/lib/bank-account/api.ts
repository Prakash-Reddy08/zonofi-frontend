import { Api,GetBankAccountResponse } from '../../lib';


export const bankAccountApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getBankAccounts: builder.query<
      GetBankAccountResponse,
      { id: string; isUsedForCashBack: boolean }
    >({
      query: (arg) => ({
        url: `invoiceservice/bankaccount/${arg.id}?isUsedForCashBack=${arg.isUsedForCashBack}`,
        method: 'GET',
      }),
    }),
  }),
  overrideExisting: true,
});

export const { useLazyGetBankAccountsQuery } = bankAccountApi;
