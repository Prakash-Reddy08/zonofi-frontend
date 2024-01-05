import { Api } from '../api';
import {
  AddChannelMemberRequest,
  Channel,
  CreateChannelRequest,
  ChannelListRequest,
  ChannelListResponse,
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
    createChannel: builder.mutation<Channel, CreateChannelRequest>({
      query: (arg) => ({
        url: `communication-v2/api/channels`,
        method: 'POST',
        body: arg,
      }),
    }),
    createFolder: builder.mutation<any, any>({
      query: (args) => ({
        url: `communication-v2/api/folder/${args.workspaceId}`,
        method: 'POST',
        body: args.body,
      }),
    }),
    getChannels: builder.query<ChannelListResponse, ChannelListRequest>({
      query: (payload) => {
        const { workspaceId, ...params } = payload;
        return {
          url: `communication-v2/api/channels/${workspaceId}`,
          method: 'GET',
          params: params,
        };
      },
    }),
    getFolders: builder.query<any, any>({
      query: (payload) => {
        const { workspaceId, ...params } = payload;
        return {
          url: `communication-v2/api/folder/${workspaceId}`,
          method: 'GET',
          params: params,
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
} = communicationApi;
