import { bugsnagService } from '../../../../Bugsnag/BugsnagService';
import { AlertMessage } from '../../../../Common/Components/AlertMessage';
import { Api } from '../../../Middlewares';
import {
  getTeamMembersAndAllCustomersSuccess,
  getTeamMembersAndAllCustomersFailed,
} from './TeamMembersAndCustomersSlice';

export const getTeamMembersAndAllCustomersFromServer =
  (payload) => async (dispatch) => {
    const { workspaceId, params } = payload;
    if (params && !params.searchKey) {
      delete params.searchKey;
    } else if (params.searchKey.length < 2) {
      return;
    }

    const queryParams = Object.keys(params)
      .map(
        (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
      )
      .join('&');
    try {
      const response = await Api.get(
        `workspace/teams/customers/${workspaceId}?${queryParams}`
      );
      let { customer, teamMembers } = response.data;
      dispatch(getTeamMembersAndAllCustomersSuccess({ customer, teamMembers }));
    } catch (err) {
      if (err && err.response && err.response.status !== 401) {
        AlertMessage(
          'ERROR',
          'Something went wrong, Please try after some time.'
        );
        bugsnagService.notify({ error: 'Error in getting sent team invites' });
        dispatch(getTeamMembersAndAllCustomersFailed(err.toString()));
        console.log(err);
      }
    }
  };

export const getTeamMemberDeatils = (payload) => async (dispatch) => {
  const { workspaceId, ...params } = payload;

  const queryParams = Object.keys(params)
    .map(
      (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
    )
    .join('&');
  try {
    const response = await Api.get(
      `teams/member/${workspaceId}?${queryParams}`
    );
    return response.data;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in getting sent team invites' });
      dispatch(getTeamMembersAndAllCustomersFailed(err.toString()));
      console.log(err);
    }
  }
};
