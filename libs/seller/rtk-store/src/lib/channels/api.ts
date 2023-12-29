import { Api } from '../api/root-api';
import {
  AddChannelMembers,
  AddChannelMembersResponse,
  AdminRequest,
  OldChannel,
  CreateChannel,
  CreateChannelResponse,
  CreateCustomerChannel,
  DeleteChannelRequest,
  DeleteChannelResponse,
  EditChannel,
  PublishMessageToChannelHierarchyRequest,
} from './model';
import _ from 'lodash';
import {
  channelParser,
  parseAddChannelMembersResponse,
  parseChangeAccessTypeData,
  parseCreateChannelData,
  parseCreateCustomerChannelData,
  parseEditChannelData,
  parseLeaveChannelMemberData,
  parseMakeMemberAsAdminData,
  parseRemoveChannelMemberData,
} from './parser';

export const channelsApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    createOldChannel: builder.mutation<OldChannel, CreateChannel>({
      query: (CreateChannel) => {
        return {
          url: 'channel',
          body: CreateChannel,
          method: 'POST',
        };
      },
      transformResponse: (response: CreateChannelResponse) => {
        return parseCreateChannelData(response);
      },
    }),
    addChannelMembers: builder.mutation<
      OldChannel | undefined,
      AddChannelMembers
    >({
      query: (AddChannelMembers) => {
        return {
          url: 'channel/addMember',
          body: AddChannelMembers,
          method: 'POST',
        };
      },
      transformResponse: (response: AddChannelMembersResponse, meta, arg) => {
        return parseAddChannelMembersResponse(response, arg.channelId);
      },
    }),
    createCustomerChannel: builder.mutation<
      OldChannel[],
      CreateCustomerChannel
    >({
      query: (CustomerChannel) => {
        return {
          url: 'channels/customerchannel',
          body: CustomerChannel,
          method: 'POST',
        };
      },
      transformResponse: (response: CreateCustomerChannel) => {
        return parseCreateCustomerChannelData(response);
      },
    }),
    getChannelMembers: builder.query<OldChannel, { id: string }>({
      query: (args) => ({
        url: `channel/${args.id}`,
        method: 'GET',
      }),
      transformResponse: (response: OldChannel) => {
        return channelParser(response);
      },
    }),
    editChannel: builder.mutation<OldChannel | undefined, EditChannel>({
      query: (EditChannel: EditChannel) => {
        return {
          url: 'channel',
          body: EditChannel,
          method: 'POST',
          responseHandler: (response) => response.text(),
        };
      },
      transformResponse: (response, meta, arg) => {
        return parseEditChannelData(arg);
      },
    }),
    changeAccessType: builder.mutation<
      OldChannel | undefined,
      { id: string; accessType: string }
    >({
      query: (args) => {
        return {
          url: `channels/access/${args.id}/${args?.accessType}`,
          method: 'POST',
          responseHandler: (response) => response.text(),
        };
      },
      transformResponse: (response: OldChannel, meta, arg) => {
        return parseChangeAccessTypeData(arg?.accessType, arg.id);
      },
    }),
    removeChannelMember: builder.mutation<
      OldChannel | undefined,
      { userId: string; channelId: string }
    >({
      query: (args) => {
        return {
          url: `channelmember/remove/${args.userId}?channelId=${args.channelId}`,
          method: 'DELETE',
          responseHandler: (response) => response.text(),
        };
      },
      transformResponse: (response, meta, arg) => {
        return parseRemoveChannelMemberData(arg?.channelId, arg.userId);
      },
    }),
    leaveChannel: builder.mutation<
      OldChannel,
      { userId: string; channelId: string }
    >({
      query: (args) => {
        return {
          url: `channels/member/leaveChannel/${args.channelId}/${args.userId}`,
          method: 'POST',
          responseHandler: (response) => response.text(),
        };
      },
      transformErrorResponse: (response, meta, args) => {
        return parseLeaveChannelMemberData(args?.channelId, args?.userId);
      },
    }),
    makeMemberAsAdmin: builder.mutation<OldChannel | undefined, AdminRequest>({
      query: (AdminRequest: AdminRequest) => {
        return {
          url: `channelmember/role`,
          method: 'POST',
          body: AdminRequest,
          responseHandler: (response) => response.text(),
        };
      },
      transformResponse: (response, meta, args) => {
        return parseMakeMemberAsAdminData(args?.channelId, args?.userId);
      },
    }),
    publishMessageToChannelHierarchy: builder.mutation<
      any,
      PublishMessageToChannelHierarchyRequest
    >({
      query: (PublishMessageToChannelHierarchyRequest) => {
        return {
          url: `channels/publishToHierarchy`,
          body: PublishMessageToChannelHierarchyRequest,
          method: 'POST',
          responseHandler: (response) => response.text(),
        };
      },
    }),
    deleteChannel: builder.mutation<
      DeleteChannelResponse,
      DeleteChannelRequest
    >({
      query(params) {
        return {
          url: 'channel/delete',
          method: 'DELETE',
          body: params,
        };
      },
      transformResponse: (response: DeleteChannelResponse[]) => {
        return response[0];
      },
    }),
  }),
});

export const {
  useCreateCustomerChannelMutation,
  useLazyGetChannelMembersQuery,
  useLeaveChannelMutation,
  useRemoveChannelMemberMutation,
  useEditChannelMutation,
  useChangeAccessTypeMutation,
  usePublishMessageToChannelHierarchyMutation,
  useMakeMemberAsAdminMutation,
  useAddChannelMembersMutation,
  useDeleteChannelMutation,
} = channelsApi;
