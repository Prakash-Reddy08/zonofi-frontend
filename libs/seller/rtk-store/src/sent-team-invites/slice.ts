import {
  createSlice,
  createEntityAdapter,
  PayloadAction,
} from '@reduxjs/toolkit';
import { sentTeamsInvitesApi } from './api';
import { sentTeamInvite } from './modal';

export const sentTeamInvitesAdapter = createEntityAdapter({
  selectId: (invite: sentTeamInvite) => invite.id,
});

interface State {
  isLoading: boolean;
}

const initialState: State = {
  isLoading: false,
};

export const sentTeamInvitesSlice = createSlice({
  name: 'sentTeamInvites',
  initialState: sentTeamInvitesAdapter.getInitialState(initialState),
  reducers: {
    addSentTeamInvite: sentTeamInvitesAdapter.upsertMany,
    updateSentTeamInvite: sentTeamInvitesAdapter.upsertOne,
    removeSentTeamInvite: sentTeamInvitesAdapter.removeOne,
    getSentTeamInvitesSuccess(state, action: PayloadAction<sentTeamInvite[]>) {
      sentTeamInvitesAdapter.setAll(state, action.payload);
      console.log('state in get team invite success', action.payload);
      return state;
    },
    getSentTeamInvitesFailed(state, action: PayloadAction<string>) {
      console.log('in get team invite failure ', state, action);
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      sentTeamsInvitesApi.endpoints.getChannelMembersSentInvite.matchFulfilled,
      (state, action) => {
        sentTeamInvitesSlice.caseReducers.addSentTeamInvite(state, action);
      }
    );
  },
});

export const {
  getSentTeamInvitesFailed,
  getSentTeamInvitesSuccess,
  addSentTeamInvite,
  updateSentTeamInvite,
  removeSentTeamInvite,
} = sentTeamInvitesSlice.actions;
