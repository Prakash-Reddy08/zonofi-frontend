import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { TeamInvite } from './model';

export const INVITE_FEATURE_KEY = 'inviteData';

export interface InviteState {
  hasTeamInvite: boolean;
  teamInvites: TeamInvite[];
}

export const initialInviteState: InviteState = {
  hasTeamInvite: false,
  teamInvites: [],
};

export const inviteSlice = createSlice({
  name: INVITE_FEATURE_KEY,
  initialState: initialInviteState,
  reducers: {
    updateHasTeamInvite(state, action: PayloadAction<boolean>) {
      state.hasTeamInvite = action.payload;
    },
    updateTeamInvites(state, action: PayloadAction<TeamInvite[]>) {
      state.teamInvites = action.payload;
    },
  },
});

export const inviteReducer = inviteSlice.reducer;

export const { updateHasTeamInvite, updateTeamInvites } = inviteSlice.actions;

export const getInviteSliceState = (rootState: RootState): InviteState =>
  rootState[INVITE_FEATURE_KEY];

export const getHasTeamInvite = createSelector(
  getInviteSliceState,
  (state) => state.hasTeamInvite
);

export const getTeamInvites = createSelector(
  getInviteSliceState,
  (state) => state.teamInvites
);
