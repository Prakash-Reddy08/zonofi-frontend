import _ from 'lodash';
import { Api } from '../api/root-api';
import {
  OldChannel,
  channelParser,
  updateChannels,
} from '@zonofi/seller-rtk-store';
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
          let customerGroups = _.cloneDeep(data);
          if (customerGroups) {
            const channels: OldChannel[] = [];
            let channelIds = [];

            customerGroups = customerGroups.map((group) => {
              channelIds = group?.channels.map((channel) => {
                return channelParser(channel);
              });
              group.channels = channelIds;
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
                    channels.push(...currentGroup.channels);
                  }
                  if (currentGroup.customerGroups.length > 0) {
                    traverseData(currentGroup.customerGroups);
                  }
                  j++;
                }
              }
            };
            dispatch(addCustomerChannelGroups(customerGroups));
            traverseData(customerGroups);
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
