import _ from 'lodash';
import { Api } from '../../api';
import { Channel, initializeChannel, updateChannels } from '../../channels';
import { getCustomerChannelSuccess } from './CustomerChannelSlice';
import { CustomerGroupChannelModel } from './model';

export const customerChannelGroupsApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getCustomerGroupChannels: builder.query<
      CustomerGroupChannelModel[],
      { workspaceId: string }
    >({
      query: (arg) => ({
        url: `channels/customer/${arg.workspaceId}`,
        method: 'GET',
      }),
      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          let customerGroups = data;
          if (data) {
            let channels: Channel[] = [];
            customerGroups = data.map((group) => {
              channels = group?.channels.map((channel) => {
                return initializeChannel(channel, undefined);
              });
              group.channels = channels;
              group.isParent = true;
              return group;
            });
            dispatch(
              getCustomerChannelSuccess({ customerGroups: customerGroups })
            );
            dispatch(updateChannels(channels));
          }
        } catch (err) {
          console.log(err, 'dispatchErr');
        }
      },
    }),
  }),
  overrideExisting: true,
});

export const { useLazyGetCustomerGroupChannelsQuery } =
  customerChannelGroupsApi;
