import { createSelector } from 'reselect';
import _filter from 'lodash/filter';
import { sentTeamInvitesAdapter } from './SentTeamInvitesSlice';
import { store } from '../../../root/root';
import { getUser } from '../../User/Selectors';

export const sentTeamInvitesNativeSelectors =
  sentTeamInvitesAdapter.getSelectors();

const getInvitesState = () => store.getState()?.invitesData?.sentTeamInvites;
const getWorkSpaceId = () => getUser()?.workspaceId || '';
const entitites = (state) => state.entities;

const teamInvitesStaus = createSelector(entitites, (invite) =>
  _filter(invite, (i) => i.inviteStatus === 'P')
);

const acceptedTeamInvitesStaus = createSelector(entitites, (invite) =>
  _filter(invite, (i) => i.inviteStatus === 'A')
);

const invitesInWorkspace = createSelector(entitites, (invite) => {
  const workspaceId = getWorkSpaceId();
  return _filter(invite, (i) => i?.senderWorkspace?.id === workspaceId);
});

export const getAllSentTeamInvites = (
  invitesState: any = getInvitesState()
) => {
  return sentTeamInvitesNativeSelectors.selectAll(invitesState);
};

export const getAllSentTeamInvitesInWorkspace = (
  invitesState: any = getInvitesState()
) => invitesInWorkspace(invitesState);

export const getAllSentTeamInvitesIds = (sentTeamInvites) => {
  return sentTeamInvitesNativeSelectors.selectIds(sentTeamInvites);
};
export const getSentTeamInvitesById = (id, sentTeamInvites) => {
  if (!sentTeamInvites) {
    sentTeamInvites = store.getState().invitesData.sentTeamInvites;
  }
  return sentTeamInvitesNativeSelectors.selectById(sentTeamInvites, id);
};
export const getSentTeamInvitesCount = (sentTeamInvites) => {
  if (!sentTeamInvites) {
    sentTeamInvites = store.getState().invitesData.sentTeamInvites;
  }
  return sentTeamInvitesNativeSelectors.selectTotal(sentTeamInvites);
};

export const getSentPendingTeamInvites = (
  invitesState: any = getInvitesState()
) => teamInvitesStaus(invitesState);

export const getSentAcceptedTeamInvites = (
  invitesState: any = getInvitesState()
) => acceptedTeamInvitesStaus(invitesState);
