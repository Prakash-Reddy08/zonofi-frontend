import { recievedTeamInvitesAdapter } from './RecievedTeamInvitesSlice';
import { createSelector } from 'reselect';
import _filter from 'lodash/filter';
import { store } from '../../../root/ReduxStore';

export const recievedTeamInvitesNativeSelectors =
  recievedTeamInvitesAdapter.getSelectors();

const getInvitesState = () =>
  store.getState()?.invitesData?.recievedTeamInvites;
const entitites = (state) => state.entities;

const teamInvitesStaus = createSelector(entitites, (invite) =>
  _filter(invite, (i) => ['P', 'N'].includes(i.inviteStatus))
);

export const getAllRecievedTeamInvites = () => {
  const recievedTeamInvites = store.getState().invitesData.recievedTeamInvites;
  return recievedTeamInvitesNativeSelectors.selectAll(recievedTeamInvites);
};
export const getAllRecievedTeamInvitesIds = (recievedTeamInvites) => {
  return recievedTeamInvitesNativeSelectors.selectIds(recievedTeamInvites);
};
export const getRecievedTeamInvitesById = (id, recievedTeamInvites) => {
  if (!recievedTeamInvites) {
    recievedTeamInvites = store.getState().invitesData.recievedTeamInvites;
  }
  return recievedTeamInvitesNativeSelectors.selectById(recievedTeamInvites, id);
};
export const getRecievedTeamInvitesCount = (recievedTeamInvites) => {
  if (!recievedTeamInvites) {
    recievedTeamInvites = store.getState().invitesData.recievedTeamInvites;
  }
  return recievedTeamInvitesNativeSelectors.selectTotal(recievedTeamInvites);
};

export const getPendingTeamInvites = (invitesState: any = getInvitesState()) =>
  teamInvitesStaus(invitesState);
