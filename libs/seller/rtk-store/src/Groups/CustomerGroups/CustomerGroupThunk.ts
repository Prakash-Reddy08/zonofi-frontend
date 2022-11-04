import { Api } from '../../api/axios-api';
// import { AlertMessage } from '@zonofi/seller-components';
// import { bugsnagService } from '@zonofi/seller-helpers';
import {
  getCustomerGroupSuccess,
  addCustomerGroups,
} from './CustomerGroupSlice';

export const getCustomerGroups = (payload) => async (dispatch) => {
  const { workspaceId } = payload;
  try {
    const response = await Api.get(
      `customergroups/communication-groups/${workspaceId}?lazy=true&format=FLAT`
    );
    console.log('customer groups data', response?.data);
    let customerGroups = response?.data;
    customerGroups = customerGroups.map((group) => {
      group.isParent = true;
      return group;
    });
    dispatch(getCustomerGroupSuccess({ customerGroups: customerGroups }));
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      // AlertMessage(
      //   'ERROR',
      //   'Something went wrong, Please try after some time.'
      // );
      // bugsnagService.notify({ error: 'Error in getting customer group list' });
      console.log(err);
    }
  }
};

export const getChildCustomerGroups = (payload) => async (dispatch) => {
  const { workspaceId, parentGroupId } = payload;
  try {
    const response = await Api.get(
      `customergroups/communication-groups/${workspaceId}?parentGroupId=${parentGroupId}&lazy=true&format=FLAT`
    );
    const customerGroups = response?.data;
    dispatch(addCustomerGroups(customerGroups));
    // console.log('customer sub groups', response?.data);
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      // AlertMessage(
      //   'ERROR',
      //   'Something went wrong, Please try after some time.'
      // );
      // bugsnagService.notify({ error: 'Error in getting customer group list' });
      console.log(err);
    }
  }
};
