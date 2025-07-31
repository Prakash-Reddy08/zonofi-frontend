import { zonoApi } from '../api';
import {
  ConversationListRequest,
  ConversationListResponse,
  UpdateConversationAssigneeRequest,
  UpdateConversationResponse,
  UpdateConversationStatusRequest,
} from './conversations-model';

export const conversationApi = zonoApi.injectEndpoints({
  endpoints: (build) => ({
    getConversations: build.query<
      ConversationListResponse,
      ConversationListRequest
    >({
      query({ sellerWorkspaceId, ...args }) {
        return {
          url: `hub/communication-v2/api/conversations/${sellerWorkspaceId}`,
          method: 'GET',
          params: { sellerWorkspaceId, ...args },
        };
      },
    }),
    updateStatus: build.mutation<
      UpdateConversationResponse,
      UpdateConversationStatusRequest
    >({
      query({ conversationId, sellerWorkspaceId, status }) {
        return {
          url: `hub/communication-v2/api/conversations/${conversationId}/status`,
          method: 'PUT',
          params: { sellerWorkspaceId },
          body: { status },
        };
      },
    }),
    updateAssignee: build.mutation<
      UpdateConversationResponse,
      UpdateConversationAssigneeRequest
    >({
      query({ conversationId, sellerWorkspaceId, teamMemberId }) {
        return {
          url: `hub/communication-v2/api/conversations/${conversationId}/assign`,
          method: 'PUT',
          params: { sellerWorkspaceId },
          body: { teamMemberId },
        };
      },
    }),
  }),
});

export const {
  useLazyGetConversationsQuery,
  useUpdateAssigneeMutation,
  useUpdateStatusMutation,
} = conversationApi;
