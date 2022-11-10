import { customerChannelAdapter } from './CustomerChannelSlice';
import { RootState, store } from '../../root';

export const customerChannelGroupsSelectors =
  customerChannelAdapter.getSelectors(
    (state: RootState) => state.groupsData.customerChannelsData
  );

export const getCustomerChannelStore = () =>
  store.getState().groupsData.customerChannelsData;

export const getCustomerChannelItems = () =>
  customerChannelGroupsSelectors.selectAll(store?.getState());

export const getCustomerChannelItemIds = () =>
  customerChannelGroupsSelectors.selectIds(store?.getState());

export const getCustomerChannelItemById = (
  id,
  customerChannel = getCustomerChannelStore()
) => {
  let groupObject;
  let data = Object.keys(customerChannel.entities).map(function (key) {
    return customerChannel.entities[key];
  });

  if (id) {
    function traverseData(currentdata, id) {
      if (currentdata.length <= 0) {
        return;
      } else {
        let j = 0;
        while (j < currentdata.length) {
          let currentgroup = currentdata[j];

          if (currentgroup.customerGroupId === id) {
            console.log(currentgroup);

            groupObject = currentgroup;
            return;
          }
          if (currentgroup.customerGroups.length > 0) {
            traverseData(currentgroup.customerGroups, id);
          }
          j++;
        }
      }
    }
    traverseData(data, id);
  } else {
    return eventsNativeSelectors.selectById(customerChannel, id);
  }

  return groupObject;
};

export const getCustomerChannelItemsCount = (
  customerChannels = getCustomerChannelStore()
) => eventsNativeSelectors.selectTotal(customerChannels);
