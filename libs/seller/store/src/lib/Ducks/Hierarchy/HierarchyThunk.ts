//@ts-nocheck
import _identity from 'lodash/identity';
import _pickBy from 'lodash/pickBy';
import { Api } from '@zonofi/seller-helpers';
import { getHierarchySuccess, addHierarchyItem } from './HierarchySlice';
import { AlertMessage } from '@zonofi/seller-components';
import { bugsnagService } from '@zonofi/seller-helpers';
import {
  addCustomerGroups,
  getCustomerChannels,
  getCustomerGroupSuccess,
} from '../Groups/Operations';
import { userOperations } from '../User';

export const getHierarchySubGroups = (payload) => async (dispatch) => {
  const { workspaceId, groupsHierarchyId } = payload;
  try {
    const response = await Api.get(
      `customergroups/hierarchy/${workspaceId}?lazy=true&groupHierarchyId=${groupsHierarchyId}`
    );

    const hierarchyItems = response?.data?.customerGroups?.map((v) => ({
      ...v,
      isParent: true,
    }));

    dispatch(getCustomerGroupSuccess({ customerGroups: hierarchyItems ?? [] }));

    return hierarchyItems;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in getting hierarchy list' });
      console.log(err);
    }
  }
};

export const getHierarchyCustomerSubGroups = (payload) => async (dispatch) => {
  const { workspaceId, groupsHierarchyId, customerGroupId } = payload;
  try {
    const response = await Api.get(
      `customergroups/hierarchy/${workspaceId}?lazy=true&groupHierarchyId=${groupsHierarchyId}&customerGroupId=${customerGroupId}`
    );

    const hierarchyItems = response?.data?.customerGroups;
    dispatch(addCustomerGroups(hierarchyItems));
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in getting hierarchy list' });
      console.log(err);
    }
  }
};

export const getHierarchyList = (payload) => async (dispatch) => {
  const { workspaceId } = payload;
  try {
    const response = await Api.get(`groups-hierarchies/${workspaceId}`);
    const hierarchyItems = response.data;
    dispatch(
      getHierarchySuccess({
        hierarchyItems: hierarchyItems,
      })
    );
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in getting hierarchy list' });
      console.log(err);
    }
  }
};

export const createHierarchy = (payload) => async (dispatch) => {
  const { workspaceId, hierarchyObj } = payload;
  try {
    const response = await Api.post(
      `customer/hierarchy/${workspaceId}`,
      hierarchyObj
    );

    if (response.status === 200) {
      const hieararchyItem = response?.data;

      if (hieararchyItem) {
        dispatch(addHierarchyItem(hieararchyItem));
        const user = userOperations.getUser();
        dispatch(getCustomerChannels(user));
        AlertMessage(
          'SUCCESS',
          `Hierarchy ${hieararchyItem.name} Successfully Created`,
          true,
          5000
        );
      }
    } else {
      const msg = response.data.message ?? response.data.error.message;
      AlertMessage('ERROR', `${msg ?? 'Something went wrong'}`);
      bugsnagService.notify({ error: 'Error in creating hierarchy' });
    }
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in creating hierarchy' });
      console.log(err);
    }
  }
};

export const getHierarchy = (payload) => async (dispatch) => {
  const { workspaceId, groupsHierarchyId } = payload;
  try {
    const response = await Api.get(
      `groups-hierarchies/${workspaceId}?groupsHierarchyId=${groupsHierarchyId}`
    );
    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in getting hierarchy data' });
      console.log(err);
    }
  }
};

export const createGroupsForHierarchy = (payload) => async (dispatch) => {
  const { workspaceId, hierarchyObj } = payload;
  try {
    const response = await Api.post(
      `groups-hierarchies/groups/${workspaceId}`,
      hierarchyObj
    );
    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in creating hierarchy groups' });
      console.log(err);
    }
  }
};

export const updateHierarchyName = (payload) => async () => {
  const { workSpaceId, name, groupsHierarchyId } = payload;
  const response = await Api.post(`customer/hierarchy/${workSpaceId}`, {
    name: name,
    groupsHierarchyId: groupsHierarchyId,
  });
  return response.data;
};

export const updateHierarchyCustomerGroupName = (payload) => async () => {
  const { workSpaceId, name, groupId } = payload;
  const response = await Api.put(`edit/customer/group/${workSpaceId}`, {
    name: name,
    groupId: groupId,
  });
  return response.data;
};
