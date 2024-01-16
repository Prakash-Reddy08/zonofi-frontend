import { Api } from '../api';
import {
  AddChannelMemberRequest,
  Channel,
  CreateChannelRequest,
  ChannelListResponse,
  ChannelListRequest,
  ChannelDetailsRequest,
  ChannelDetails,
  Folder,
  MoveChannelRequest,
  LeaveChannelRequest,
  DeleteChannelV2Request,
} from './model';

export const communicationApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    addChannelMember: builder.mutation<void, AddChannelMemberRequest>({
      query: (arg) => ({
        url: `communication-v2/api/channel/member`,
        method: 'POST',
        body: arg,
      }),
    }),
    removeChannelMember: builder.mutation<void, AddChannelMemberRequest>({
      query: (arg) => ({
        url: `communication-v2/api/channel/member`,
        method: 'PUT',
        body: arg,
      }),
    }),
    deleteChannelV2: builder.mutation<void, DeleteChannelV2Request>({
      query: (args) => ({
        url: `communication-v2/api/channels/${args.workspaceId}?channelId=${args.channelId}`,
        method: 'DELETE',
      }),
    }),
    deleteFolderV2: builder.mutation<void, any>({
      query: (args) => ({
        url: `communication-v2/api/folder/${args.workspaceId}?folderId=${args.folderId}`,
        method: 'DELETE',
      }),
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled.then(() => {
          dispatch(communicationApi.endpoints.getChannels.initiate(request));
        });
      },
    }),
    moveChannel: builder.mutation<void, MoveChannelRequest>({
      query: (args) => ({
        url: `communication-v2/api/channels/move/${args.workspaceId}`,
        method: 'POST',
        body: args.body,
      }),
    }),
    createChannel: builder.mutation<Channel, CreateChannelRequest>({
      query: (arg) => ({
        url: `communication-v2/api/channels`,
        method: 'POST',
        body: arg,
      }),
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled.then(() => {
          dispatch(communicationApi.endpoints.getChannels.initiate(request));
        });
      },
    }),
    createFolder: builder.mutation<Folder, any>({
      query: (args) => ({
        url: `communication-v2/api/folder/${args.workspaceId}`,
        method: 'POST',
        body: args.body,
      }),
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled.then(() => {
          dispatch(communicationApi.endpoints.getChannels.initiate(request));
        });
      },
    }),
    moveFolder: builder.mutation<Folder, any>({
      query: (args) => ({
        url: `communication-v2/api/folder/move/${args.workspaceId}`,
        method: 'POST',
        body: args.body,
      }),
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled.then(() => {
          dispatch(communicationApi.endpoints.getChannels.initiate(request));
        });
      },
    }),
    getChannels: builder.query<ChannelListResponse, ChannelListRequest>({
      query: (payload) => {
        const { workspaceId, inviteId, principalWorkspaceId } = payload;
        const queryParams = [`inviteId=${inviteId}`];

        if (principalWorkspaceId) {
          queryParams.push(`principalWorkspaceId=${principalWorkspaceId}`);
        }

        return {
          url: `communication-v2/api/channels/${workspaceId}?${queryParams.join(
            '&'
          )}`,
          method: 'GET',
        };
      },
    }),
    getFolders: builder.query<Folder[], ChannelListRequest>({
      query: (payload) => {
        const { workspaceId, inviteId, principalWorkspaceId } = payload;
        const queryParams = [`inviteId=${inviteId}`];

        if (principalWorkspaceId) {
          queryParams.push(`principalWorkspaceId=${principalWorkspaceId}`);
        }
        return {
          url: `communication-v2/api/folder/${workspaceId}?${queryParams.join(
            '&'
          )}`,
          method: 'GET',
        };
      },
    }),
    getChannelDetails: builder.query<ChannelDetails, ChannelDetailsRequest>({
      query: (payload) => {
        const { workspaceId, channelId } = payload;
        return {
          url: `communication-v2/api/channel/member?workspaceId=${workspaceId}&id=${channelId}`,
          method: 'GET',
        };
      },
    }),
    leaveChannel: builder.mutation<void, LeaveChannelRequest>({
      query: (arg) => {
        const { channelId, ...params } = arg;
        return {
          url: `communication-v2/api/channels/leave/${channelId}`,
          method: 'GET',
          params: params,
          responseHandler: (response) => response.text(),
        };
      },
    }),
  }),
});

export const {
  useAddChannelMemberMutation,
  useCreateChannelMutation,
  useLazyGetChannelsQuery,
  useLazyGetChannelDetailsQuery,
  useCreateFolderMutation,
  useLazyGetFoldersQuery,
  useDeleteChannelV2Mutation,
  useMoveChannelMutation,
  useDeleteFolderV2Mutation,
  useRemoveChannelMemberMutation,
  useLeaveChannelMutation,
  useMoveFolderMutation,
} = communicationApi;
