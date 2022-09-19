//@ts-nocheck
import { customerGroupAdapter } from './CustomerGroupSlice';
import { store } from '../../../root/ReduxStore';

export const customerGroupSelectors = customerGroupAdapter.getSelectors(
  //@ts-ignore
  (state) => state.customerGroup
);

export const eventsNativeSelectors = customerGroupAdapter.getSelectors();

const getCustomerGroupStore = () =>
  store.getState().groupData.customerGroupsData;

export const getCustomerGroupItems = (
  customerGroup = getCustomerGroupStore()
) => eventsNativeSelectors.selectAll(customerGroup);

export const getCustomerGroupItemIds = (
  customerGroup = getCustomerGroupStore()
) => eventsNativeSelectors.selectIds(customerGroup);

export const getCustomerGroupItemById = (
  id,
  customerGroup = getCustomerGroupStore()
) => eventsNativeSelectors.selectById(customerGroup, id);

export const getCustomerGroupItemsCount = (
  customerGroup = getCustomerGroupStore()
) => eventsNativeSelectors.selectTotal(customerGroup);

export const getCustomerGroupsByParentId = (parentGroupId) => {
  const groups = getCustomerGroupItems();
  const filterByParentId = groups.filter((group) => {
    if (group?.parentGroupId === parentGroupId) {
      return group;
    }
  });
  return filterByParentId;
};
