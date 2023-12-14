import { Api } from '../api';
import { updateNewFeedsAdded } from '../miscellaneous';
import { Event, EventRequestParams } from './model';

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
      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled;
          dispatch(updateNewFeedsAdded(true));
        } catch (err) {
          console.log(err, 'dispatchErr');
        }
      },
    }),
  }),
});

export const { useLazyGetEventsQuery } = eventsApi;
