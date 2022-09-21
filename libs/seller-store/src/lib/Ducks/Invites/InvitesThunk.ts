//@ts-nocheck
import { Api } from '@zonofi/seller-helpers';

export const getPendingInvitesFromServer = (payload) => async (dispatch) => {
  try {
    const response = await Api.get('invites/pending');
    const recievedInvites = response.data;
    console.log('recived invites', recievedInvites);

    // dispatch(
    //   updateRecievedTeamInvites(
    //     recievedInvites.filter((t) => t.inviteType === 'team'),
    //   ),
    // );
    // dispatch(
    //   updateRecievedPrincipalInvites(
    //     recievedInvites.filter((t) => t.inviteType === 'principal'),
    //   ),
    // );
  } catch (err) {
    // dispatch(getRecievedTeamInvitesFailed(err.toString()));
    console.log(err);
  }
};

export const getInviteDetails = (payload) => async (dispatch) => {
  try {
    const { inviteId } = payload;
    const response = await Api.get(`invite/${inviteId}`);
    return response;
  } catch (err) {
    console.log(err);
  }
};
