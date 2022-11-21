import { Api } from '../api';
import { TeamInviteResponse } from './model';

export const inviteApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getTeamInvite: builder.query<TeamInviteResponse, void>({
      query() {
        return {
          url: `teamInvite`,
          method: 'GET',
        };
      },
    }),
  }),
});

export const { useGetTeamInviteQuery } = inviteApi;
