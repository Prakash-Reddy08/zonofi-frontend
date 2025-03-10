import { Api } from '../api/root-api';
import {
  CreateBankAccountRequest,
  CreateUpiIdRequest,
  DeleteBankAccountRequest,
  DeleteUpiIdRequest,
  GetAccountsRequest,
  GetOneAccountRequest,
} from './model';

export const bankDetailsApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    createBankAccount: builder.mutation<any, CreateBankAccountRequest>({
      query(args) {
        return {
          url: `hub/orgs/api/bankaccount/${args.params.sellerWorkspaceId}`,
          method: 'POST',
          body: args.body,
          params: args.params,
        };
      },
    }),
    createUpiId: builder.mutation<any, CreateUpiIdRequest>({
      query(args) {
        return {
          url: `hub/orgs/api/upi/${args.params.sellerWorkspaceId}`,
          method: 'POST',
          body: args.body,
          params: args.params,
        };
      },
    }),
    getAccounts: builder.query<any, GetAccountsRequest>({
      query(args) {
        return {
          url: `hub/orgs/api/accounts/${args.params.sellerWorkspaceId}`,
          method: 'GET',
          params: args.params,
        };
      },
    }),
    getOneAccount: builder.query<any, GetOneAccountRequest>({
      query(args) {
        return {
          url: `hub/orgs/api/account/${args.params.sellerWorkspaceId}/${args.params.id}`,
          method: 'GET',
          params: args.params,
        };
      },
    }),
    deleteBankAccount: builder.query<any, DeleteBankAccountRequest>({
      query(args) {
        return {
          url: `hub/orgs/api/bankaccount/${args.params.sellerWorkspaceId}/${args.id}`,
          method: 'DELETE',
          params: args.params,
        };
      },
    }),
    deleteUpiId: builder.query<any, DeleteUpiIdRequest>({
      query(args) {
        return {
          url: `hub/orgs/api/upiid/${args.params.sellerWorkspaceId}/${args.id}`,
          method: 'DELETE',
          params: args.params,
        };
      },
    }),
  }),
});

export const {
  useCreateBankAccountMutation,
  useCreateUpiIdMutation,
  useLazyGetAccountsQuery,
  useLazyGetOneAccountQuery,
  useLazyDeleteBankAccountQuery,
  useLazyDeleteUpiIdQuery,
} = bankDetailsApi;
