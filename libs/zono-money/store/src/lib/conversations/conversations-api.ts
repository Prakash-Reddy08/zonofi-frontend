import { zonoApi } from '../api/zonoApi';
import {
  ConversationListRequest,
  ConversationListResponse,
  ConversationMessagesRequest,
  ConversationMessagesResponse,
  ConversationStatusGroup,
  ConversationStatusResponse,
  MessageMediaRequest,
  PublishMessagePayload,
  UpdateConversationAssigneeRequest,
  UpdateConversationResponse,
  UpdateConversationStatusRequest,
  UpdateConversationTagsRequest,
  UpdateConversationTagsResponse,
  WaConfigData,
} from './conversations-model';
import { loadConversationStatusMap } from './conversations-slice';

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
          headers: {
            'Cache-control': 'no-cache',
          },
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
    getConversationStatuses: build.query<
      ConversationStatusResponse,
      { sellerWorkspaceId: string }
    >({
      query({ sellerWorkspaceId }) {
        return {
          url: `hub/communication-v2/api/conversation-status/${sellerWorkspaceId}`,
          method: 'GET',
          params: { sellerWorkspaceId },
        };
      },
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        queryFulfilled
          .then((response) => {
            const { data } = response;
            const statusMap: Record<ConversationStatusGroup, string[]> = {
              [ConversationStatusGroup.OPEN]: [],
              [ConversationStatusGroup.INPROGRESS]: [],
              [ConversationStatusGroup.CLOSED]: [],
            };
            data.statuses.forEach(({ category, status }) => {
              statusMap[category].push(status);
            });
            dispatch(loadConversationStatusMap(statusMap));
          })
          .catch((error) =>
            console.log('getConversationStatuses error', error)
          );
      },
    }),
    getConversationMessage: build.query<
      ConversationMessagesResponse,
      ConversationMessagesRequest
    >({
      query: ({ conversationId, sellerWorkspaceId }) => ({
        url: `hub/communication-v2/api/conversations/detail/${conversationId}`,
        method: 'GET',
        params: { sellerWorkspaceId },
      }),
    }),
    getMessageMediaUrl: build.mutation<string, MessageMediaRequest>({
      query(arg) {
        return {
          url: `sign/url`,
          method: 'POST',
          body: { destination: 'channels', ...arg },
        };
      },
      transformResponse: (response: { presignedUrl: string }) => {
        return response.presignedUrl;
      },
    }),
    publishMessage: build.mutation<void, PublishMessagePayload>({
      query(arg) {
        return {
          url: 'hub/communication-v2/api/communicate/send',
          method: 'POST',
          body: { ...arg },
        };
      },
    }),
    getWhatsappConfig: build.query<
      WaConfigData[],
      { sellerWorkspaceId: string }
    >({
      query({ sellerWorkspaceId }) {
        return {
          url: `hub/orgs/api/whatsapp-config?sellerWorkspaceId=${sellerWorkspaceId}`,
          method: 'GET',
        };
      },
    }),
    removeAssignee: build.mutation<
      UpdateConversationResponse,
      UpdateConversationAssigneeRequest
    >({
      query({ conversationId, sellerWorkspaceId, teamMemberId }) {
        return {
          url: `hub/communication-v2/api/conversations/${conversationId}/unassign`,
          method: 'PUT',
          params: { sellerWorkspaceId },
          body: { teamMemberId },
        };
      },
    }),
    updateConversationTags: build.mutation<
      UpdateConversationTagsResponse,
      UpdateConversationTagsRequest
    >({
      query(args) {
        const { conversationId, workspaceId, tags } = args;
        return {
          url: `hub/communication-v2/api/conversations/tags/${conversationId}`,
          method: 'PUT',
          body: { tags, workspaceId, sellerWorkspaceId: workspaceId },
        };
      },
    }),
  }),
});

export const {
  useLazyGetConversationsQuery,
  useUpdateAssigneeMutation,
  useUpdateStatusMutation,
  useLazyGetConversationStatusesQuery,
  useLazyGetConversationMessageQuery,
  useGetMessageMediaUrlMutation,
  usePublishMessageMutation,
  useLazyGetWhatsappConfigQuery,
  useRemoveAssigneeMutation,
  useUpdateConversationTagsMutation,
} = conversationApi;
