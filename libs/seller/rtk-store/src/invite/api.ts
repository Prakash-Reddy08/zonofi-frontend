import { Api } from '../api';
import {
  PrincipalInviteResponse,
  TeamInvite,
  TeamInviteResponse,
} from './model';

export const inviteApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getTeamInvite: builder.query<TeamInvite[], void>({
      query() {
        return {
          url: `teamInvite`,
          method: 'GET',
        };
      },
      transformResponse: (response: TeamInviteResponse) => {
        return response.teamInvites;
      },
    }),
    getPrincipalInvite: builder.query<PrincipalInviteResponse, void>({
      query() {
        return { url: `principalinvite`, method: 'GET' };
      },
    }),
  }),
});

export const { useLazyGetTeamInviteQuery, useLazyGetPrincipalInviteQuery } =
  inviteApi;
