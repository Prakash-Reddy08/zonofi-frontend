import { bankAccountRequest, bankAccountResponse } from '.';
import { zonoApi } from '../api';

export const bankAccountApi = zonoApi.injectEndpoints({
  endpoints: (build) => ({
    createBankAccount: build.mutation<bankAccountResponse, bankAccountRequest>({
      query: (args) => {
        const { workspaceId, accountNumber, IFSCCode, isUsedForCashBack } =
          args;
        return {
          url: 'invoiceservice/bankaccount',
          body: {
            workspaceId: workspaceId,
            accountNumber: accountNumber,
            IFSCCode: IFSCCode,
            isUsedForCashBack: isUsedForCashBack,
          },
          method: 'POST',
        };
      },
      invalidatesTags: ['BankAccount'],
    }),
  }),
  overrideExisting: true,
});

// eslint-disable-next-line no-empty-pattern
export const { useCreateBankAccountMutation } = bankAccountApi;
