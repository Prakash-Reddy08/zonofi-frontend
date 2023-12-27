import { Api } from '../api';
import { AddChannelMemberRequest, CreateChannelRequest } from './model';

export const communicationApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    addChannelMembers: builder.mutation<void, AddChannelMemberRequest>({
      query: (arg) => ({
        url: `communication-v2/channel/member`,
        method: 'POST',
        body: arg,
      }),
    }),
    createChannel: builder.mutation<void, CreateChannelRequest>({
      query: (arg) => ({
        url: `communication-v2/channels`,
        method: 'POST',
        body: arg,
      }),
    }),
    getChannels: builder.query<any, any>({
      query: (payload) => {
        return {
          url: `communication-v2/channels/${payload.workspaceId}?inviteId=${payload.params.inviteId}`,
          method: 'GET',
          params: payload.parmas,
        };
      },
    }),
  }),
});

export const {
  useAddChannelMembersMutation,
  useCreateChannelMutation,
  useLazyGetChannelsQuery,
} = communicationApi;
