import { Api } from '../api';
import { AgentSettings, AgentSettingsRequest } from './model';

export const agentApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getAgentSettings: builder.query<
      AgentSettings,
      { sellerWorkspaceId: string }
    >({
      query: ({ sellerWorkspaceId }) => ({
        url: `hub/bot/api/v1/agent-settings/${sellerWorkspaceId}`,
        method: 'GET',
        params: { sellerWorkspaceId },
      }),
    }),
    updateAgentSettings: builder.mutation<AgentSettings, AgentSettingsRequest>({
      query: ({ sellerWorkspaceId, ...body }) => ({
        url: `hub/bot/api/v1/agent-settings/${sellerWorkspaceId}`,
        method: 'PATCH',
        params: { sellerWorkspaceId },
        body,
      }),
    }),
  }),
});

export const { useLazyGetAgentSettingsQuery, useUpdateAgentSettingsMutation } =
  agentApi;
