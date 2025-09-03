import { Api } from '../api';
import {
  ConversationListRequest,
  ConversationListResponse,
  ConversationMessagesRequest,
  ConversationMessagesResponse,
  ConversationStatusGroup,
  ConversationStatusResponse,
  MessageMediaRequest,
  UpdateConversationAssigneeRequest,
  UpdateConversationResponse,
  UpdateConversationStatusRequest,
} from './conversations-model';
import { PublishMessagePayload } from '../channel';
import { loadConversationStatusMap } from './conversations-slice';
import {
  InputItem,
  ListFilterInput,
  ListFilterKeys,
  MobileSiftScreen,
  updateMobileFiltersByScreen,
} from '../filter';

export const conversationApi = Api.injectEndpoints({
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
    getConversationStatuses: build.query<
      ConversationStatusResponse,
      { sellerWorkspaceId: string; isMobile?: boolean }
    >({
      query({ sellerWorkspaceId }) {
        return {
          url: `hub/communication-v2/api/conversation-status/${sellerWorkspaceId}`,
          method: 'GET',
          params: { sellerWorkspaceId },
        };
      },
      async onQueryStarted({ isMobile }, { dispatch, queryFulfilled }) {
        dispatch(
          updateMobileFiltersByScreen({
            screen: MobileSiftScreen.CONVERSATIONS,
            filter: {},
            loading: true,
          }),
        );

        queryFulfilled
          .then((response) => {
            const { data } = response;
            if (isMobile) {
              const conversationStatus: InputItem[] =
                data?.statuses?.map((item) => ({
                  id: item.status,
                  value: item.status,
                  selected: false,
                })) || [];

              conversationStatus.unshift({
                id: '',
                value: 'All',
                selected: true,
                isDefault: true,
              });
              const listFilter: Partial<ListFilterInput> = {
                [ListFilterKeys.ConversationStatus]: {
                  multiSelect: false,
                  value: conversationStatus,
                },
              };
              dispatch(
                updateMobileFiltersByScreen({
                  screen: MobileSiftScreen.CONVERSATIONS,
                  filter: { listFilter },
                  loading: false,
                }),
              );
            } else {
              const statusMap: Record<ConversationStatusGroup, string[]> = {
                [ConversationStatusGroup.OPEN]: [],
                [ConversationStatusGroup.INPROGRESS]: [],
                [ConversationStatusGroup.CLOSED]: [],
              };
              data.statuses.forEach(({ category, status }) => {
                statusMap[category].push(status);
              });
              dispatch(loadConversationStatusMap(statusMap));
            }
          })
          .catch((error) =>
            console.log('getConversationStatuses error', error),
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
    publishMessageApi: build.mutation<void, PublishMessagePayload>({
      query(arg) {
        return {
          url: 'hub/communication-v2/api/communicate/send',
          method: 'POST',
          body: { ...arg },
        };
      },
    }),
    getWhatsappConfig: build.query<any, { sellerWorkspaceId: string }>({
      query({ sellerWorkspaceId }) {
        return {
          url: `hub/orgs/api/whatsapp-config?sellerWorkspaceId=${sellerWorkspaceId}`,
          method: 'GET',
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
  usePublishMessageApiMutation,
  useLazyGetWhatsappConfigQuery,
} = conversationApi;
