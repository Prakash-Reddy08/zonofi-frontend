import { Api } from '@zonofi/seller-helpers';
import {
  getRecievedTeamInvitesSuccess,
  getRecievedTeamInvitesFailed,
} from './RecievedTeamInvitesSlice';
import { userOperations } from '../../User';
import { bugsnagService } from '@zonofi/seller-helpers';

export const getRecievedTeamInvites = (payload) => async (dispatch) => {
  try {
    const response = await Api.get('teamInvite');
    const teamInvites = response.data.teamInvites;
    console.log('teamInvites', teamInvites);
    dispatch(getRecievedTeamInvitesSuccess({ teamInvites: teamInvites }));
    const pendingTeamMembers = teamInvites.filter((invite) => {
      return invite.inviteStatus === 'P';
    });
    console.log('pendingTeamMembers', pendingTeamMembers);
    if (payload?.userId) {
      const userData = {
        teamInviteId:
          pendingTeamMembers.length > 0 ? pendingTeamMembers[0].id : '',
        id: payload.userId,
      };
      console.log(userData);
      //@ts-ignore
      dispatch(userOperations.updateUser(userData));
    }
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      dispatch(getRecievedTeamInvitesFailed(err.toString()));
      bugsnagService.notify({ error: 'Error in getting received team invite' });
      console.log(err);
    }
  }
};
