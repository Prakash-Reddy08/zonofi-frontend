import {RootState, store  } from '../../lib';
import {customerGroupAdapter} from './slice';

export const customerGroupSelectors = customerGroupAdapter.getSelectors(
  (state: RootState) => state.CustomerGroup
);

// export const eventsNativeSelectors = customerGroupAdapter.getSelectors();

export const getCustomerGroupStore = () =>
  store.getState().CustomerGroup;

export const getCustomerGroupItems = (
  customerGroup = getCustomerGroupStore()
) => customerGroupSelectors.selectAll(store?.getState());


export const getCustomerGroupItemIds = (
  customerGroup = getCustomerGroupStore()
) => customerGroupSelectors.selectIds(store?.getState());

export const getCustomerGroupItemById = (
  id:string,
  customerGroup = getCustomerGroupStore()
) => customerGroupSelectors.selectById(store?.getState(), id);

export const getCustomerGroupItemsCount = (
  customerGroup = getCustomerGroupStore()
) => customerGroupSelectors.selectTotal(store?.getState());

 export const getCustomerGroupsByParentId = (parentGroupId:string) => {
  const groups = getCustomerGroupItems();
  //TO-DO
         //@ts-ignore
   const filterByParentId = groups.filter((group) => {
     if (group?.parentGroupId === parentGroupId) {
       return group;
     }
   });
   return filterByParentId;
 };
