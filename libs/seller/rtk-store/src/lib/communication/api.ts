import { Api } from '../api';
import { AddChannelMemberRequest } from './model';

export const communicationApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    addChannelMembers: builder.mutation<void, AddChannelMemberRequest>({
      query: (arg) => ({
        url: `communication-v2/channel/member`,
        method: 'POST',
        body: arg,
      }),
    }),
  }),
});

export const { useAddChannelMembersMutation } = communicationApi;
