import {
  createSlice,
  createEntityAdapter,
  PayloadAction,
} from '@reduxjs/toolkit';
import { reInviteTeamMember } from './SentTeamInvitesThunks';

export const sentTeamInvitesAdapter = createEntityAdapter({
  selectId: (invite: any) => invite.id,
});

interface State {
  isLoading: boolean;
}

const initialState: State = {
  isLoading: false,
};

const slice = createSlice({
  name: 'sentTeamInvites',
  initialState: sentTeamInvitesAdapter.getInitialState(initialState),
  reducers: {
    addSentTeamInvite: sentTeamInvitesAdapter.upsertMany,
    updateSentTeamInvite: sentTeamInvitesAdapter.upsertOne,
    removeSentTeamInvite: sentTeamInvitesAdapter.removeOne,
    getSentTeamInvitesSuccess(state, action: PayloadAction<any>) {
      sentTeamInvitesAdapter.setAll(state, action.payload.teamInvites);
      console.log('state in get team invite success', action.payload);
      return state;
    },
    getSentTeamInvitesFailed(state, action: PayloadAction<string>) {
      console.log('in get team invite failure ', state, action);
    },
  },
  extraReducers: {
    [(reInviteTeamMember.pending as unknown) as string]: (state, action) => {
      state.isLoading = true;
    },
    [(reInviteTeamMember.fulfilled as unknown) as string]: (state, action) => {
      state.isLoading = false;
    },
    [(reInviteTeamMember.rejected as unknown) as string]: (state, action) => {
      state.isLoading = false;
    },
  },
});

export const {
  getSentTeamInvitesFailed,
  getSentTeamInvitesSuccess,
  addSentTeamInvite,
  updateSentTeamInvite,
  removeSentTeamInvite,
} = slice.actions;
export default slice.reducer;
