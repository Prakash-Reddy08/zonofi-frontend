import { createAsyncThunk } from '@reduxjs/toolkit';
import { bugsnagService } from '../../../../Bugsnag/BugsnagService';
import { AlertMessage } from '../../../../Common/Components/AlertMessage';
import _pickBy from 'lodash/pickBy';
import _identity from 'lodash/identity';
// import { Api } from '../../State/Middlewares';
import { Api } from '../../../Middlewares';
import {
  getCustomerListSuccess,
  updateCustomer
} from './SentPrincipalInvitesSlice';
import * as apiConstants from '../../../Middlewares/ApiConstants';

export const sendPrincipalInvite = createAsyncThunk(
  'invites/sendPrincipalInvite',
  async (payload) => {
    const response = await Api.post('send/principalinvites', payload);
    const data = response.data;
    if (response.status === 200) {
      const obj = {
        data: {
          address: null,
          businessPAN: data.inviteDetails.businessPAN,
          companyName: data.inviteDetails.companyName,
          createdDate: data.inviteDetails.createdDate,
          customerGroups: data.customerGroup,
          distributorCode: data.inviteDetails.distributorCode,
          gstin: data.inviteDetails.gstin,
          physicalAddress: JSON.stringify(data.inviteDetails.physicalAddress),
          postalCode: data.inviteDetails.postalCode,
          profilePic: null,
          senderUserId: data.senderUserId,
          senderWorkspaceId: data.senderWorkspaceId,
          spaceName: null,
          status: data.status,
          success: data.success,
          updatedDate: data.inviteDetails.updatedDate,
          workspaceMembersCount: 0,
          name: data.inviteDetails.name,
          phone: data.phone,
          id: data.inviteDetails.inviteId,
          stateId: data.inviteDetails.stateId,
          countryId: data.inviteDetails.countryId,
          email: data.inviteDetails.email,
          cityName: data.inviteDetails.cityName
        }
      };
      return obj;
    } else {
      if (data.errorFields) {
        const sample = {
          gstNo: 'Customer with the same GST No already exist',
          distributorCode:
            'Customer with the same distributorCode already exist'
        };
        AlertMessage(
          'ERROR',
          sample[data.errorFields[0]] ??
            `Customer with the same mobile No Already Exists`
        );
      } else if (data.details) {
        AlertMessage('ERROR', 'Invalid email address');
      } else if (data.message) {
        AlertMessage('ERROR', data.message);
      }
    }
  }
);

// Get "Sent Principal Invite"(Customers) List
export const getCustomersList = (payload) => async (dispatch) => {
  const { workspaceId, ...paramObject } = payload;
  const params = _pickBy(paramObject, _identity);
  const queryParams = Object.keys(params)
    .map(
      (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
    )
    .join('&');
  try {
    const response: any = await Api.get(
      `customers/${workspaceId}?includeWorkspaceMembers=1&includeCustomerGroupAssignments=1&${queryParams}`
    );
    const customerList = response.data.records;

    if (customerList) {
      dispatch(
        getCustomerListSuccess({
          customerList: customerList,
          pageNo: paramObject.pageNo,
          param: payload.searchKey
        })
      );
    }
    console.log('customerList data', response.data);
    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in getting customer list' });
      console.log('error in principal invites', err);
    }
  }
};

export const addGroupsToCustomers = (payload) => async (dispatch) => {
  const { principalWorkspaceId, body } = payload;

  try {
    const response: any = await Api.post(
      `${apiConstants.CUSTOMERS}/${apiConstants.GROUPASSIGNMENT}/${principalWorkspaceId}`,
      body
    );
    if (response?.status === 200) {
      const customerList = {
        id: response?.data[0]?.inviteId,
        groups: response?.data[0]?.customerGroup
      };
      dispatch(updateCustomer(customerList));
    }
    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in adding customers to groups' });
      console.log('Error in adding customers to groups', err);
    }
  }
};

export const editCustomer = (payload) => async (dispatch) => {
  const { inviteId, phone, inviteDetails } = payload;

  try {
    const response: any = await Api.put(
      `customers/edit/${inviteId}?phone=${phone}`,
      inviteDetails
    );
    if (response?.data === 'updated Successfully') {
      const customerList = {
        id: inviteId,
        phone: phone,
        name: inviteDetails.name,
        businessPAN: inviteDetails.businessPAN,
        gstin: inviteDetails.gstin,
        distributorCode: inviteDetails.distributorCode,
        companyName: inviteDetails.companyName,
        physicalAddress: JSON.stringify(inviteDetails.physicalAddress),
        postalCode: inviteDetails.postalCode,
        stateId: inviteDetails.stateId,
        countryId: inviteDetails.countryId,
        email: inviteDetails.email,
        cityName: inviteDetails.cityName
      };
      dispatch(updateCustomer(customerList));
      AlertMessage('Success', 'Customer has updated sucessfully', true);
    } else {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
    }
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in getting customer list' });
      console.log('error in principal invites', err);
    }
  }
};

export const reInviteCustomer = createAsyncThunk(
  'invites/reInviteCustomer',
  async (payload: any) => {
    try {
      const response = await Api.post('customers/reinvite', payload);
      console.log('I am in payload', response);
      return response;
    } catch (err) {
      if (err && err.response && err.response.status !== 401) {
        AlertMessage(
          'ERROR',
          'Something went wrong, Please try after some time.'
        );
        bugsnagService.notify({ error: 'Error in reinvite customer' });
        console.log('error in principal invites', err);
      }
    }
  }
);

export const inviteUploadedCustomer = createAsyncThunk(
  'invites/inviteUploadedCustomer',
  async (inviteId: string) => {
    try {
      const response = await Api.put(`customers/${inviteId}`, {
        status: 'P'
      });
      console.log('I am in inviteUploadedCustomer', response);
      return response;
    } catch (err) {
      if (err && err.response && err.response.status !== 401) {
        AlertMessage(
          'ERROR',
          'Something went wrong, Please try after some time.'
        );
        bugsnagService.notify({ error: 'Error in uploading customers' });
        console.log('error in principal invites', err);
      }
    }
  }
);

export const searchCustomerReports = (payload) => async (dispatch) => {
  const { workspaceId, ...paramObject } = payload;
  const params = _pickBy(paramObject, _identity);
  const queryParams = Object.keys(params)
    .map(
      (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
    )
    .join('&');
  try {
    const response = await Api.get(
      `customer/search/${workspaceId}?${queryParams}`
    );
    console.log('searchChequeBookReports inside', response.data);
    // let customerList = response.data;
    // await dispatch(
    //   getCustomerListSuccess({
    //     customerList: customerList,
    //   }),
    // );

    console.log('response', response);
    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in getting cheque book reports'
      });
    }
  }
};

export const getStates = () => async () => {
  try {
    const response = await Api.get(`states`);
    return response?.data;
  } catch (err) {
    if (err?.response?.status !== 401) {
      console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in getting states list'
      });
    }
  }
};

export const getCountries = () => async () => {
  try {
    const response = await Api.get(`countries`);
    return response?.data;
  } catch (err) {
    if (err?.response?.status !== 401) {
      console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in getting countries list'
      });
    }
  }
};
