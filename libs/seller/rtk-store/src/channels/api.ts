import { Api } from '../api';
import {
  AddChannelMembers,
  AddChannelMembersResponse,
  AdminRequest,
  Channel,
  CreateChannel,
  CreateChannelResponse,
  CreateCustomerChannel,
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
  parseRemoveChannelMemberData,
} from './parser';

export const channelsApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    createChannel: builder.mutation<Channel[], CreateChannel>({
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
    addChannelMembers: builder.mutation<Channel[], AddChannelMembers>({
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
    createCustomerChannel: builder.mutation<Channel[], CreateCustomerChannel>({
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
    getChannelMembers: builder.query<Channel[], { id: string }>({
      query: (args) => ({
        url: `channel/${args.id}`,
        method: 'GET',
      }),
      transformResponse: (response: Channel) => {
        return [channelParser(response)];
      },
    }),
    editChannel: builder.mutation<Channel[], EditChannel>({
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
      Channel[],
      { id: string; accessType: string }
    >({
      query: (args) => {
        return {
          url: `channels/access/${args.id}`,
          method: 'POST',
        };
      },
      transformResponse: (response: Channel, meta, arg) => {
        return parseChangeAccessTypeData(arg?.accessType, arg.id, response);
      },
    }),
    removeChannelMember: builder.mutation<
      Channel[],
      { userId: string; channelId: string }
    >({
      query: (args) => {
        return {
          url: `channelmember/remove/${args.userId}?channelId=${args.channelId}`,
          method: 'POST',
          responseHandler: (response) => response.text(),
        };
      },
      transformResponse: (response, meta, arg) => {
        return parseRemoveChannelMemberData(arg?.channelId, arg.userId);
      },
    }),
    leaveChannel: builder.mutation<
      Channel[],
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
        return parseRemoveChannelMemberData(args?.channelId, args?.userId);
      },
    }),
    makeMemberAsAdmin: builder.mutation<Channel[], AdminRequest>({
      query: (AdminRequest: AdminRequest) => {
        return {
          url: `channelmember/role`,
          method: 'POST',
          body: AdminRequest,
        };
      },
      transformErrorResponse: (response, meta, args) => {
        return parseRemoveChannelMemberData(args?.channelId, args?.userId);
      },
    }),
    publishMessageToChannelHierarchy: builder.mutation<
      any,
      PublishMessageToChannelHierarchyRequest
    >({
      query: (params) => {
        return {
          url: 'channels/publishToHierarchy',
          body: params,
          method: 'POST',
        };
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
  useCreateChannelMutation,
  usePublishMessageToChannelHierarchyMutation,
} = channelsApi;
