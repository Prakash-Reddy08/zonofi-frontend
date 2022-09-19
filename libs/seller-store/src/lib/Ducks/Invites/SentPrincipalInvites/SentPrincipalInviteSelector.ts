import { createSelector } from 'reselect';
import _keys from 'lodash/keys';
import _filter from 'lodash/filter';

import { adapter } from './SentPrincipalInvitesSlice';
import { store } from '../../../root/ReduxStore';
import { getUser } from '../../User/Selectors';

const nativeSelectors = adapter.getSelectors();

const getState = () => store.getState()?.invitesData?.sentPrincipalInvites;
const getWorkSpaceId = () => getUser()?.workspaceId || '';
const entities = (state) => state.entities;

const invitesInWorkspace = createSelector(entities, (invite) => {
  const workspaceId = getWorkSpaceId();
  return _filter(invite, (i) => i?.senderWorkspaceId === workspaceId);
});

// Native Selectors
export const getSentPrincipalInvites = (state: any = getState()) =>
  nativeSelectors.selectAll(state);

export const getSentPrincipalInvitesCount = (state: any = getState()) =>
  nativeSelectors.selectTotal(state);

export const getSentPrincipalInvitesIds = (state: any = getState()) =>
  nativeSelectors.selectIds(state);

export const getSentPrincipalInviteById = (id, state: any = getState()) =>
  nativeSelectors.selectById(state, id);

export const getSentPrincipalInvitesByIds = (ids, state: any = getState()) =>
  ids.map((id) => nativeSelectors.selectById(state, id));

// Custom Selectors
export const isSentPrincipalInvitesLoading = (state: any = getState()) =>
  state.isLoading;

export const getSentPrincipalInvitesInWorkspace = (
  invitesState: any = getState()
) => invitesInWorkspace(invitesState);
