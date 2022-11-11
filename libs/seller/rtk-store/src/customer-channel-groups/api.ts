import _ from 'lodash';
import { Api } from '../api';
import { Channel, channelParser, updateChannels } from '../channels';
import { addCustomerChannelGroups } from './slice';
import { CustomerChannelGroupModel } from './model';

export const customerChannelGroupsApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getCustomerGroupChannels: builder.query<
      CustomerChannelGroupModel[],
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
                return channelParser(channel, undefined);
              });
              group.channels = channels;
              group.isParent = true;
              return group;
            });
            const traverseData = (
              customerChannelData: CustomerChannelGroupModel[]
            ) => {
              if (customerChannelData.length <= 0) {
                return;
              } else {
                let j = 0;
                while (j < customerChannelData.length) {
                  const currentGroup = customerChannelData[j];
                  if (currentGroup.channels.length > 0) {
                    channelTraversal(currentGroup.channels);
                  }
                  if (currentGroup.customerGroups.length > 0) {
                    traverseData(currentGroup.customerGroups);
                  }
                  j++;
                }
              }
            };
            const channelTraversal = (channelData: Channel[]) => {
              let k = 0;
              while (k < channelData.length) {
                const item = channelParser(channelData[k], undefined);
                channels.push(item);
                k++;
              }
            };

            console.log('before');

            // traverseData(customerGroups);
            console.log('after');

            dispatch(addCustomerChannelGroups(customerGroups));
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
