import { customerChannelAdapter } from './slice';
import { RootState, store } from '@zonofi/seller-rtk-store';

export const customerChannelGroupsSelectors =
  customerChannelAdapter.getSelectors(
    (state: RootState) => state.CustomerChannelGroups
  );

export const getCustomerChannelStore = () =>
  store.getState().CustomerChannelGroups;

export const getCustomerChannelGroups = () =>
  customerChannelGroupsSelectors.selectAll(store?.getState());

export const getCustomerChannelItemIds = () =>
  customerChannelGroupsSelectors.selectIds(store?.getState());

export const getCustomerChannelItemById = (
  id: string,
  customerChannel = getCustomerChannelStore()
) => {
  let groupObject;
  const data = Object.keys(customerChannel.entities).map(function (key) {
    return customerChannel.entities[key];
  });

  // TODO: Need to check later
  if (id) {
    function traverseData(currentdata: string | any[], id: string) {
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
    return customerChannelGroupsSelectors.selectById(store?.getState(), id);
  }

  return groupObject;
};

export const getCustomerChannelItemsCount = (
  customerChannels = getCustomerChannelStore()
) => customerChannelGroupsSelectors.selectTotal(store?.getState());

export const getCustomerChannelItems = (
  customerChannels = getCustomerChannelStore()
) => customerChannelGroupsSelectors.selectAll(store?.getState());
