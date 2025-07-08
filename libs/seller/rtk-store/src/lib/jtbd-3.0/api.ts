import { Api } from '../api/root-api';
import {
  FetchEventRequest,
  FetchEventResponse,
  MixpanelEventResponse,
  MixpanelEvnetRequest,
  MixpanelTrackUserRequest,
  MixpanelTrackUserResponse,
  UpsertEventRequest,
  UpsertEventResponse,
} from './model';

export const JTBDApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    fetchEvents: builder.mutation<FetchEventResponse, FetchEventRequest>({
      query(args) {
        return {
          url: `hub/orgs/api/mixpanel/get-workspace-events`,
          method: 'POST',
          body: args.body,
          params: args.params,
        };
      },
    }),
    mixpanelEvent: builder.mutation<
      MixpanelEventResponse,
      MixpanelEvnetRequest
    >({
      query(args) {
        return {
          url: `hub/orgs/api/mixpanel/event`,
          method: 'POST',
          body: args.body,
          params: args.params,
        };
      },
    }),
    mixpanelTrackUser: builder.mutation<
      MixpanelTrackUserResponse,
      MixpanelTrackUserRequest
    >({
      query(args) {
        return {
          url: `hub/orgs/api/mixpanel/track-user`,
          method: 'POST',
          body: args.body,
          params: args.params,
        };
      },
    }),
    upsertEvent: builder.mutation<UpsertEventResponse, UpsertEventRequest>({
      query(args) {
        return {
          url: `hub/orgs/api/mixpanel/workspace-event`,
          method: 'POST',
          body: args.body,
          params: args.params,
        };
      },
    }),
  }),
});

export const {
  useFetchEventsMutation,
  useMixpanelEventMutation,
  useMixpanelTrackUserMutation,
  useUpsertEventMutation,
} = JTBDApi;
