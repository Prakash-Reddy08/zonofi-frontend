import { Api } from '../api/root-api';
import { CreateBankAccountRequest, CreateUpiIdRequest } from './model';

export const bankDetailsApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    createBankAccount: builder.mutation<
      any,
      {
        body: CreateBankAccountRequest;
        workspaceId: string;
      }
    >({
      query(args) {
        return {
          url: `hub/orgs/api/bankaccount/${args.workspaceId}`,
          method: 'POST',
          body: args.body,
        };
      },
    }),
    createUpiId: builder.mutation<
      any,
      {
        body: CreateUpiIdRequest;
        workspaceId: string;
      }
    >({
      query(args) {
        return {
          url: `hub/orgs/api/upi/${args.workspaceId}`,
          method: 'POST',
          body: args.body,
        };
      },
    }),
  }),
});

export const { useCreateBankAccountMutation, useCreateUpiIdMutation } =
  bankDetailsApi;
