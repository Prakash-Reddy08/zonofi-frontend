import {combineReducers} from '@reduxjs/toolkit';
import {default as sentTeamInvites} from './SentTeamInvites/SentTeamInvitesSlice';
import {default as recievedTeamInvites} from './RecievedTeamInvites/RecievedTeamInvitesSlice';
import {default as receivedPrincipalInvites} from './ReceivedPrincipalInvites/ReceivedPrincipalInvitesSlice';
import {default as sentPrincipalInvites} from './SentPrincipalInvites/SentPrincipalInvitesSlice';
import {default as teamMembersAndCustomers} from './TeamMembersAndCustomers/TeamMembersAndCustomersSlice';

export * as invitesOperations from './Operations';

export const invitesReducer = combineReducers({
  sentTeamInvites,
  recievedTeamInvites,
  receivedPrincipalInvites,
  sentPrincipalInvites,
  teamMembersAndCustomers,
});
