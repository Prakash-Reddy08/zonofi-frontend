import { Api } from '../api';
import {
  AddChannelMemberRequest,
  Channel,
  CreateChannelRequest,
  ChannelListRequest,
} from './model';

export const communicationApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    addChannelMember: builder.mutation<void, AddChannelMemberRequest>({
      query: (arg) => ({
        url: `communication-v2/channel/member`,
        method: 'POST',
        body: arg,
      }),
    }),
    createChannel: builder.mutation<Channel, CreateChannelRequest>({
      query: (arg) => ({
        url: `communication-v2/channels`,
        method: 'POST',
        body: arg,
      }),
    }),
    getChannels: builder.query<Channel[], ChannelListRequest>({
      query: (payload) => {
        const { workspaceId, ...params } = payload;
        return {
          url: `communication-v2/channels/${workspaceId}`,
          method: 'GET',
          params: params,
        };
      },
    }),
  }),
});

export const {
  useAddChannelMemberMutation,
  useCreateChannelMutation,
  useLazyGetChannelsQuery,
} = communicationApi;
