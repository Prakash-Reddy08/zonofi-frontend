//@ts-nocheck

import { Api } from '@zonofi/seller-helpers';
import { AlertMessage } from '@zonofi/seller-components';
import { bugsnagService } from '@zonofi/seller-helpers';
import {
  CollectionByTeamMemberRequest,
  CollectionByTeamMember,
  DueTodayByCustomerSegment,
  DueByRoute,
} from './DayBookModel';
import _pickBy from 'lodash/pickBy';
import _identity from 'lodash/identity';
import { dispatch } from '../../root/root';
import {
  addDueByRoute,
  addDueTodayByCustomerSegments,
  addTodaysCollectionByTeamMembers,
} from './DayBookSlice';

export const getDueByCustomerSegemnts = (payload) => async () => {
  try {
    const { workspaceId } = payload;
    const url = `reports/daybook/due-today-by-customer?${getQueryParams(
      payload
    )}`;
    const response = await Api.get<DueTodayByCustomerSegment[]>(url, {
      headers: {
        module: 'integration',
        workspaceId: workspaceId,
      },
    });

    if (response?.data) {
      dispatch(addDueTodayByCustomerSegments(response?.data));
    }
    return response.data;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in displaying TodayByCustomers data',
      });
    }
  }
};

export const getCollectionByTeamMembers =
  (payload: CollectionByTeamMemberRequest) => async () => {
    try {
      const url = `reports/daybook/today-collection-by-member?${getQueryParams(
        payload
      )}`;
      const response = await Api.get<CollectionByTeamMember[]>(url, {
        headers: {
          module: 'integration',
        },
      });
      if (response?.data) {
        dispatch(addTodaysCollectionByTeamMembers(response.data));
      }
    } catch (err) {
      if (err && err.response && err.response.status !== 401) {
        console.log(err);
        AlertMessage(
          'ERROR',
          'Something went wrong, Please try after some time.'
        );
        bugsnagService.notify({
          error: 'Error in displaying TodayCollectionByTeamMembers data',
        });
      }
    }
  };

export const getDueByRoute = (payload) => async () => {
  try {
    const { workspaceId } = payload;
    const url = `reports/daybook/due-by-route?${getQueryParams(payload)}`;
    const response = await Api.get<DueByRoute[]>(url, {
      headers: {
        module: 'integration',
        workspaceId: workspaceId,
      },
    });

    if (response?.data) {
      dispatch(addDueByRoute(response?.data));
    }
    return response.data;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in displaying TodayByCustomers data',
      });
    }
  }
};

const getQueryParams = (payload: any) => {
  const params = _pickBy(payload, _identity);
  return Object.keys(params)
    .map(
      (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
    )
    .join('&');
};
