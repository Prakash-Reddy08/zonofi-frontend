import { Api } from '../api';
import { AddChannelMemberRequest } from './model';

export const communicationApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    addChannelMember: builder.mutation<void, AddChannelMemberRequest>({
      query: (arg) => ({
        url: `communication-v2/channel/member`,
        method: 'POST',
        body: arg,
      }),
    }),
  }),
});

export const { useAddChannelMemberMutation } = communicationApi;
