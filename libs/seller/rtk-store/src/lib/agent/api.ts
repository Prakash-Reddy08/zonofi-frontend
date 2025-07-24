import { Api } from '../api';
import { getQueryParams } from '../helpers';
import {
  AgentSettingsUpdateRequest,
  AgentSettingsResponse,
  AgentSettingsGetRequest,
  AudienceRequest,
  AudienceResponse,
  UpdateAudienceRequest,
  SendWhatsappMessageRequest,
  SendWhatsappMessageResponse,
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
    sendWhatsappMessage: builder.mutation<
      SendWhatsappMessageResponse,
      SendWhatsappMessageRequest
    >({
      query: (args) => ({
        url: `hub/bot/api/v1/zotok-mock`,
        method: 'POST',
        params: args.params,
        body: args.body,
      }),
    }),
  }),
});

export const {
  useLazyGetAgentSettingsQuery,
  useUpdateAgentSettingsMutation,
  useLazyGetAgentAudienceQuery,
  useUpdateAgentAudienceMutation,
  useSendWhatsappMessageMutation,
} = agentApi;
