import { Api } from '../api';
import {
  AddChannelMemberRequest,
  Channel,
  CreateChannelRequest,
  ChannelListResponse,
  ChannelListRequest,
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
    deleteChannelV2: builder.mutation<void, any>({
      query: (args) => ({
        url: `communication-v2/api/channels/${args.workspaceId}?channelId=${args.channelId}`,
        method: 'DELETE',
      }),
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled.then((response) => {
          dispatch(communicationApi.endpoints.getChannels.initiate(request));
          dispatch(communicationApi.endpoints.getFolders.initiate(request));
        });
      },
    }),
    deleteFolderV2: builder.mutation<void, any>({
      query: (args) => ({
        url: `communication-v2/api/folder/${args.workspaceId}?folderId=${args.folderId}`,
        method: 'DELETE',
      }),
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled.then((response) => {
          dispatch(communicationApi.endpoints.getChannels.initiate(request));
          dispatch(communicationApi.endpoints.getFolders.initiate(request));
        });
      },
    }),
    moveChannel: builder.mutation<void, any>({
      query: (args) => ({
        url: `communication-v2/api/channels/move/${args.workspaceId}`,
        method: 'POST',
        body: args.body,
      }),
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled.then((response) => {
          dispatch(communicationApi.endpoints.getChannels.initiate(request));
          dispatch(communicationApi.endpoints.getFolders.initiate(request));
        });
      },
    }),
    createChannel: builder.mutation<Channel, CreateChannelRequest>({
      query: (arg) => ({
        url: `communication-v2/api/channels`,
        method: 'POST',
        body: arg,
      }),
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled.then((response) => {
          dispatch(communicationApi.endpoints.getChannels.initiate(request));
          dispatch(communicationApi.endpoints.getFolders.initiate(request));
        });
      },
    }),
    createFolder: builder.mutation<any, any>({
      query: (args) => ({
        url: `communication-v2/api/folder/${args.workspaceId}`,
        method: 'POST',
        body: args.body,
      }),
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled.then((response) => {
          dispatch(communicationApi.endpoints.getChannels.initiate(request));
          dispatch(communicationApi.endpoints.getFolders.initiate(request));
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

    getFolders: builder.query<any, any>({
      query: (payload) => {
        const { workspaceId, inviteId } = payload;
        return {
          url: `communication-v2/api/folder/${workspaceId}?inviteId=${inviteId}`,
          method: 'GET',
          // params: params,
        };
      },
    }),
    getChannelDetails: builder.query<any, any>({
      query: (payload) => {
        const { workspaceId, channelId } = payload;
        return {
          url: `communication-v2/api/channel/member?workspaceId=${workspaceId}&id=${channelId}`,
          method: 'GET',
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
} = communicationApi;
