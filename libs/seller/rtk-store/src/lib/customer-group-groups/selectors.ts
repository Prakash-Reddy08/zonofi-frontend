import { customerGroupAdapter } from './slice';
import { RootState, store } from '@zonofi/seller-rtk-store';

export const customerGroupSelectors = customerGroupAdapter.getSelectors(
  (state: RootState) => state.CustomerGroup
);

export const customerGroupsNativeSelectors =
  customerGroupAdapter.getSelectors();

export const getCustomerGroupStore = () => store.getState().CustomerGroup;

export const getCustomerGroupItems = (
  customerGroup = getCustomerGroupStore()
) => customerGroupsNativeSelectors.selectAll(customerGroup);

export const getCustomerGroupItemIds = (
  customerGroup = getCustomerGroupStore()
) => customerGroupSelectors.selectIds(store?.getState());

export const getCustomerGroupItemById = (
  id: string,
  customerGroup = getCustomerGroupStore()
) => customerGroupSelectors.selectById(store?.getState(), id);

export const getCustomerGroupItemsCount = (
  customerGroup = getCustomerGroupStore()
) => customerGroupSelectors.selectTotal(store?.getState());

export const getCustomerGroupsByParentId = (parentGroupId: string) => {
  const groups = getCustomerGroupItems();
  const filterByParentId = groups.filter((group) => {
    if (group?.parentGroupId === parentGroupId) {
      return group;
    }
    return null;
  });
  return filterByParentId;
};
