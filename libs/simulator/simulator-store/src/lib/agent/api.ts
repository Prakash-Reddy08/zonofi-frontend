import { getQueryParams } from '@zonofi/simulator-common';
import { Api } from '../api';
import {
  AgentSettingsUpdateRequest,
  AgentSettingsResponse,
  AgentSettingsGetRequest,
  AudienceRequest,
  AudienceResponse,
  UpdateAudienceRequest,
  AgentGuidanceGetRequest,
  AgentGuidanceGetResponse,
  AgentGuidanceUpdateResponse,
  AgentGuidanceUpdateRequest,
} from './model';

export const agentApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getAgentSettings: builder.query<
      AgentSettingsResponse,
      AgentSettingsGetRequest
    >({
      query: (args) => ({
        url: `hub/bot/api/v1/agent-settings/${args.sellerWorkspaceId}`,
        method: 'GET',
        params: args,
      }),
    }),
    getAgentGuidance: builder.query<
      AgentGuidanceGetResponse[],
      AgentGuidanceGetRequest
    >({
      query: (args) => ({
        url: `hub/bot/api/v1/agent-guidance/${args.sellerWorkspaceId}`,
        method: 'GET',
        params: args,
      }),
    }),
    updateAgentGuidance: builder.mutation<
      AgentGuidanceUpdateResponse[],
      AgentGuidanceUpdateRequest
    >({
      query: (args) => ({
        url: `hub/bot/api/v1/agent-guidance/${args.params.sellerWorkspaceId}`,
        method: 'PATCH',
        params: args.params,
        body: args.body,
      }),
    }),
    updateAgentSettings: builder.mutation<
      AgentSettingsResponse,
      AgentSettingsUpdateRequest
    >({
      query: ({ sellerWorkspaceId, ...body }) => ({
        url: `hub/bot/api/v1/agent-settings/${sellerWorkspaceId}`,
        method: 'PATCH',
        params: { sellerWorkspaceId },
        body,
      }),
    }),
    getAgentAudience: builder.query<AudienceResponse, AudienceRequest>({
      query: (args) => ({
        url: `hub/orgs/api/agent/audience/${
          args.sellerWorkspaceId
        }?${getQueryParams(args)}`,
        method: 'GET',
      }),
    }),
    updateAgentAudience: builder.mutation<
      { status: string; statusCode: number },
      UpdateAudienceRequest
    >({
      query: ({ inviteIds, ...params }) => ({
        url: `hub/orgs/api/agent/audience/update`,
        method: 'POST',
        params,
        body: { inviteIds },
      }),
    }),
  }),
});

export const {
  useLazyGetAgentSettingsQuery,
  useUpdateAgentSettingsMutation,
  useLazyGetAgentAudienceQuery,
  useUpdateAgentAudienceMutation,
  useLazyGetAgentGuidanceQuery,
  useUpdateAgentGuidanceMutation,
} = agentApi;
