import { combineReducers } from '@reduxjs/toolkit';
import { sentTeamInvites } from './SentTeamInvites';
import { recievedTeamInvites } from './RecievedTeamInvites';
import { receivedPrincipalInvites } from './ReceivedPrincipalInvites';
import { sentPrincipalInvites } from './SentPrincipalInvites';
import { teamMembersAndCustomers } from './TeamMembersAndCustomers';
export * from './Types';
// export * as invitesOperations from './Operations';
export * from './Types';
export const invitesReducer = combineReducers({
  sentTeamInvites,
  recievedTeamInvites,
  receivedPrincipalInvites,
  sentPrincipalInvites,
  teamMembersAndCustomers,
});
