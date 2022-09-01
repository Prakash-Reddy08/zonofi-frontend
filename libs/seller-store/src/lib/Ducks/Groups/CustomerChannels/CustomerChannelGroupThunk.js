import { Api } from '../../../Middlewares';
import { AlertMessage } from '../../../../Common/Components/AlertMessage';
import { bugsnagService } from '../../../../Bugsnag/BugsnagService';
import { createUUID } from '../../../../Common/Utils';
import { initializeChannel } from '../../Channels/Utils';
import { getCustomerChannelSuccess } from './CustomerChannelSlice';
import { channelsOperations } from '../../Channels';
import { pubnubOperations } from '../../../../State/Ducks/Pubnub';

export const getCustomerChannels = (payload) => async (dispatch) => {
  const { workspaceId } = payload;
  try {
    console.log('getCustomerChannels', workspaceId);
    if (workspaceId) {
      const response = await Api.get(`channels/customer/${workspaceId}?`);
      console.log('customer groups data', response?.data);
      let customerGroups = response?.data;
      if (customerGroups) {
        let channels = [];
        // let defaultChannelId = '';
        let channelIds = [];
        customerGroups = customerGroups.map((group) => {
          channelIds = group?.channels.map((channel) => {
            let mediaObj = {};
            // if (channel?.isDefault) {
            //   defaultChannelId = channel?.id;
            // }
            if (channel?.contentType) {
              mediaObj = {
                channelID: channel.id,
                mediaID: createUUID(),
                mimeType: channel?.contentType ?? '',
                contentUrl: `${channel.id}.${
                  channel?.contentType.split('/')[1]
                }`,
                contentType: 'image',
                isLoading: false,
                localPath: '',
                storageStatus: 'P',
                messageID: '',
              };
            }
            let channelObj = initializeChannel(channel);
            let modifiedChannel = {
              ...channelObj,
              avatar: mediaObj,
            };
            return modifiedChannel;
          });
          group.channels = channelIds;
          group.isParent = true;
          return group;
        });

        function traverseData(currentdata) {
          if (currentdata.length <= 0) {
            return;
          } else {
            let j = 0;
            while (j < currentdata.length) {
              let currentgroup = currentdata[j];
              if (currentgroup.channels.length > 0) {
                channelTraversal(currentgroup.channels);
              }
              if (currentgroup.customerGroups.length > 0) {
                traverseData(currentgroup.customerGroups);
              }
              j++;
            }
          }
        }

        function channelTraversal(channeldata) {
          let k = 0;
          while (k < channeldata.length) {
            let channelObj = initializeChannel(channeldata[k]);
            channels.push(channelObj);
            k++;
          }
        }
        dispatch(getCustomerChannelSuccess({ customerGroups: customerGroups }));
        traverseData(customerGroups);
        dispatch(channelsOperations.updateChannels(channels));
        dispatch(pubnubOperations.updateHistoryUnreadCount());
      }
    }
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in getting customer group list' });
      console.log(err);
    }
  }
};

export const getCustomerGroupChannels = (payload) => async (dispatch) => {};
