import { customerChannelAdapter } from './CustomerChannelSlice';
import { store } from '../../../root/ReduxStore';

export const eventsNativeSelectors = customerChannelAdapter.getSelectors();

export const getCustomerChannelStore = () =>
  store.getState().groupData.customerChanneslData;

export const getCustomerChannelItems = (
  customerChannel = getCustomerChannelStore()
) => eventsNativeSelectors.selectAll(customerChannel);

export const getCustomerChannelItemIds = (
  customerChannel = getCustomerChannelStore()
) => eventsNativeSelectors.selectIds(customerChannel);

export const getCustomerChannelItemById = (
  id,
  customerChannel = getCustomerChannelStore()
) => {
  let groupObject;
  const data = Object.keys(customerChannel.entities).map(function (key) {
    return customerChannel.entities[key];
  });

  if (id) {
    function traverseData(currentdata, id) {
      if (currentdata.length <= 0) {
        return;
      } else {
        let j = 0;
        while (j < currentdata.length) {
          const currentgroup = currentdata[j];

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
