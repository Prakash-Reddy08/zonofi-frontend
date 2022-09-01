import { createAsyncThunk } from '@reduxjs/toolkit';
import { bugsnagService } from '../../../../Bugsnag/BugsnagService';
import { AlertMessage } from '../../../../Common/Components/AlertMessage';
import _isEmpty from 'lodash/isEmpty';
import { Api } from '../../../Middlewares';
import {
  getSentTeamInvitesSuccess,
  getSentTeamInvitesFailed,
  addSentTeamInvite,
  updateSentTeamInvite,
  removeSentTeamInvite,
} from './SentTeamInvitesSlice';
import * as apiConstants from '../../../Middlewares/ApiConstants';

export const getSentTeamInvitesFromServer = (payload) => async (dispatch) => {
  const { workspaceId } = payload;
  try {
    const response = await Api.get(
      `teams/list/${workspaceId}?includeCustomerGroups=${true}&&includePendingInvites=${true}`
    );
    console.log('teamInvites575785', response);
    let teamInvites = response.data;
    dispatch(getSentTeamInvitesSuccess({ teamInvites: teamInvites }));
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in getting sent team invites' });
      dispatch(getSentTeamInvitesFailed(err.toString()));
      console.log(err);
    }
  }
};

export const sendTeamInvitesToServer = (payload) => async (dispatch) => {
  const { teamInviteObj } = payload;
  try {
    const response = await Api.post('send/teaminvites', teamInviteObj);
    console.log('send teamInvites43242', response);
    if (response?.status === 200) {
      let successTeamInvites = response.data.filter((invite) => {
        return invite.success;
      });
      if (successTeamInvites.length) {
        dispatch(addSentTeamInvite(successTeamInvites));
      }
      let failedTeamInvites = response.data.filter((invite) => {
        return !invite.success;
      });
      if (failedTeamInvites.length) {
        failedTeamInvites.map((invite) => {
          if (!_isEmpty(invite)) {
            return AlertMessage('Error', invite.message);
          }
        });
      }
    }
    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      let errorMessage = err.response.data.error.message;
      AlertMessage('ERROR', errorMessage);
      bugsnagService.notify({ error: errorMessage });
      dispatch(getSentTeamInvitesFailed(err.toString()));
      console.log(err);
    }
  }
};

export const addGroupsToTeams = (payload) => async (dispatch) => {
  const { workspaceId, body } = payload;
  try {
    const response = await Api.post(
      `${apiConstants.TEAMS}/${apiConstants.TEAMGROUPASSIGNMENT}/${workspaceId}`,
      body
    );
    if (response?.status === 200) {
      let invite = {
        id: body.inviteId,
        groups: response?.data[0]?.customerGroup,
      };
      dispatch(updateSentTeamInvite(invite));
    }
    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage('ERROR', 'Error in adding team member to group');
      bugsnagService.notify({ error: 'Error in adding team member to group' });
      console.log('Error in adding team member to group', err);
    }
  }
};

export const reInviteTeamMember = createAsyncThunk(
  'invites/reInviteTeamMember',
  async (payload) => {
    try {
      const response = await Api.post('teams/reinvite', payload);
      return response;
    } catch (err) {
      if (err && err.response && err.response.status !== 401) {
        AlertMessage(
          'ERROR',
          'Something went wrong, Please try after some time.'
        );
        bugsnagService.notify({ error: 'Error in reinvite team member' });
        console.log('error in principal invites', err);
      }
    }
  }
);

export const promoteTeamMemberAsAdmin = (payload) => async (dispatch) => {
  const { id, ...params } = payload;
  try {
    const response = await Api.post('workspaces/member/role', params);
    let invite = {
      id,
      role: 'admin',
    };
    if (response?.status === 200) {
      dispatch(updateSentTeamInvite(invite));
    }
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in promoting team member as admin',
      });
      console.log('error in promoting as admin', err);
    }
  }
};

export const revokeAccessForTeamMember = (payload) => async (dispatch) => {
  const { id, ...params } = payload;
  try {
    const response = await Api.post('workspaces/members/revoke', params);
    if (response?.status === 200) {
      dispatch(removeSentTeamInvite(id));
    }
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in removing team member' });
      console.log('error in promoting as admin', err);
    }
  }
};

export const inviteTeam = createAsyncThunk(
  'invites/inviteTeam',
  async (inviteId) => {
    try {
      const response = await Api.put(`teams/${inviteId}`, {
        status: 'P',
      });
      console.log('I am in inviteTeam', inviteId);
      return response;
    } catch (err) {
      if (err && err.response && err.response.status !== 401) {
        AlertMessage(
          'ERROR',
          'Something went wrong, Please try after some time.'
        );
        bugsnagService.notify({ error: 'Error in inviteTeam' });
        console.log('error in team invites', err);
      }
    }
  }
);

////

export const getEditAssignmentInfo = (payload) => async (dispatch) => {
  const { workspaceId, inviteId } = payload;
  try {
    const response = await Api.get(
      `teams/groups/${workspaceId}?inviteId=${inviteId}`
    );

    return response.data;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in getting sent team invites' });
    }
  }
};

export const getEditAssignmentInfoCustomer = (payload) => async (dispatch) => {
  const { workspaceId, inviteId } = payload;
  try {
    const response = await Api.get(
      `customergroups/assinged/${workspaceId}?inviteId=${inviteId}`
    );

    return response.data;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in getting sent team invites' });
    }
  }
};

export const removeGroupAssignment = (payload) => async (dispatch) => {
  try {
    const response = await Api.post('teams/remove/group', payload);
    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in removing team member' });
      console.log('error in promoting as admin', err);
    }
  }
};

export const removeCustomersGroupAssignment = (payload) => async (dispatch) => {
  try {
    const response = await Api.post('customer/remove/group', payload);
    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in removing team member' });
      console.log('error in promoting as admin', err);
    }
  }
};
