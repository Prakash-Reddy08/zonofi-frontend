import { zonoApi } from '../api';
import {
  FieldOpsCustomerListRequest,
  FieldOpsCustomerListResponse,
} from './field-ops-model';

export const FieldOpsApi = zonoApi.injectEndpoints({
  endpoints: (builder) => ({
    getBeatPlanCustomerList: builder.query<
      FieldOpsCustomerListResponse,
      FieldOpsCustomerListRequest
    >({
      query: (args) => {
        return {
          url: `/hub/orgs/api/beat-plan/team/customers/${args.sellerWorkspaceId}`,
          method: 'GET',
          params: args,
          cache: 'no-cache',
        };
      },
    }),
  }),
  overrideExisting: true,
});

export const { useLazyGetBeatPlanCustomerListQuery } = FieldOpsApi;
