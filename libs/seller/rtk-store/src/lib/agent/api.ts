import { Api } from '../api';
import {
  AgentSettingsUpdateRequest,
  AgentSettingsResponse,
  AgentSettingsGetRequest,
} from './model';

export const agentApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getAgentSettings: builder.query<
      AgentSettingsResponse,
      AgentSettingsGetRequest
    >({
      query: ({ sellerWorkspaceId }) => ({
        url: `hub/bot/api/v1/agent-settings/${sellerWorkspaceId}`,
        method: 'GET',
        params: { sellerWorkspaceId },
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
  }),
});

export const { useLazyGetAgentSettingsQuery, useUpdateAgentSettingsMutation } =
  agentApi;
