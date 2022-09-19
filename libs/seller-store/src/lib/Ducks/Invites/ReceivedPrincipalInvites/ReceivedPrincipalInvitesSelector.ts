import { createSelector } from 'reselect';
import _keys from 'lodash/keys';
import _filter from 'lodash/filter';

import { adapter } from './ReceivedPrincipalInvitesSlice';
import { store } from '../../../root/ReduxStore';

const nativeSelectors = adapter.getSelectors();

const getState = () => store.getState()?.invitesData?.receivedPrincipalInvites;

const entitites = (state) => state.entities;
const selectFirmName = createSelector(
  entitites,
  (invite) => invite[_keys(invite)[0]]?.inviteDetails?.companyName
);
const selectReceivedPendingPrincipalInvites = createSelector(
  entitites,
  (invite) => _filter(invite, (i) => ['P', 'N'].includes(i.status))
);

// Native Selectors
export const getReceivedPrincipalInvites = (state: any = getState()) =>
  nativeSelectors.selectAll(state);

export const getReceivedPrincipalInvitesCount = (state: any = getState()) =>
  nativeSelectors.selectTotal(state);

export const getReceivedPrincipalInvitesIds = (state: any = getState()) =>
  nativeSelectors.selectIds(state);

export const getReceivedPrincipalInviteById = (id, state: any = getState()) =>
  nativeSelectors.selectById(state, id);

export const getReceivedPrincipalInvitesByIds = (
  ids,
  state: any = getState()
) => ids.map((id) => nativeSelectors.selectById(state, id));

// Custom Selectors
export const getFirmNameFromReceivedPrincipalInvite = (
  state: any = getState()
) => selectFirmName(state) || '';

export const isReceivedPrincipalInvitesLoading = (state: any = getState()) =>
  state.isLoading;

export const getReceivedPendingPrincipalInvites = (state: any = getState()) =>
  selectReceivedPendingPrincipalInvites(state);
