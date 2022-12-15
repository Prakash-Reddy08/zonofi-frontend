import {Api, Event, EventRequestParams } from '../../lib';

export const eventsApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getEvents: builder.query<
      Event[],
      { workspaceId: string; params: EventRequestParams }
    >({
      query(inputParams) {
        return {
          url: `events/${inputParams?.workspaceId}`,
          method: 'GET',
          params: inputParams?.params,
        };
      },
    }),
  }),
});

export const { useLazyGetEventsQuery } = eventsApi;
