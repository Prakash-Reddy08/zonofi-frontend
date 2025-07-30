import { zonoApi } from '../api';
import { ConversationListRequest, ConversationListResponse } from './model';

export const conversationApi = zonoApi.injectEndpoints({
  endpoints: (build) => ({
    getConversations: build.query<
      ConversationListResponse,
      ConversationListRequest
    >({
      query({ sellerWorkspaceId }) {
        return {
          url: `hub/communication-v2/api/conversations/${sellerWorkspaceId}`,
          method: 'GET',
          params: { sellerWorkspaceId },
        };
      },
    }),
  }),
});

export const { useLazyGetConversationsQuery } = conversationApi;
