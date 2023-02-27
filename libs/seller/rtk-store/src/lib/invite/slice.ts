import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import _ from 'lodash';
import { RootState } from '../root';
import { inviteApi } from './api';
import { PrincipalInvite, TeamInvite } from './model';

export const INVITE_FEATURE_KEY = 'inviteData';

export interface InviteState {
  teamInvites: TeamInvite[];
  principalInvite: PrincipalInvite[];
}

export const initialInviteState: InviteState = {
  teamInvites: [],
  principalInvite: [],
};



export const inviteSlice = createSlice({
  name: INVITE_FEATURE_KEY,
  initialState: initialInviteState,
  reducers: {
    updateTeamInvites(state, action: PayloadAction<TeamInvite[]>) {
      state.teamInvites = action.payload;
    },
    updatePrincipalInvite(state, action: PayloadAction<PrincipalInvite[]>) {
      state.principalInvite = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      inviteApi.endpoints.getTeamInvite.matchFulfilled,
      (state, action) =>
        inviteSlice.caseReducers.updateTeamInvites(state, action)
    );
    builder.addMatcher(
      inviteApi.endpoints.getPrincipalInvite.matchFulfilled,
      (state, action) =>
        inviteSlice.caseReducers.updatePrincipalInvite(state, action)
    );
  },
});

export const inviteReducer = inviteSlice.reducer;

export const { updateTeamInvites } = inviteSlice.actions;

export const getInviteSliceState = (rootState: RootState): InviteState =>
  rootState[INVITE_FEATURE_KEY];

export const getHasTeamInvite = createSelector(
  getInviteSliceState,
  (state) => !_.isEmpty(state.teamInvites)
);

export const getTeamInvites = createSelector(
  getInviteSliceState,
  (state) => state.teamInvites
);

export const getPrincipalInvite = createSelector(
  getInviteSliceState,
  (state) => state.principalInvite
);

export const getPendingTeamInvites = createSelector(
  getInviteSliceState,
  (state) => state.teamInvites.filter((i) => ['P', 'N'].includes(i.inviteStatus))
);