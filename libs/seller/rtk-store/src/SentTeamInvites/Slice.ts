import {
  createSlice,
  createEntityAdapter,
  PayloadAction,
} from '@reduxjs/toolkit';

export const sentTeamInvitesAdapter = createEntityAdapter({
  selectId: (invite: any) => invite.id,
});

interface State {
  isLoading: boolean;
}

const initialState: State = {
  isLoading: false,
};

export const sentTeamInviteSlice = createSlice({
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
    
  },
});



export const {   getSentTeamInvitesFailed,
  getSentTeamInvitesSuccess,
  addSentTeamInvite,
  updateSentTeamInvite,
  removeSentTeamInvite, } = sentTeamInviteSlice.actions;









