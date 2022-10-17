import {
  createSlice,
  createEntityAdapter,
  PayloadAction,
} from '@reduxjs/toolkit';

export const recievedTeamInvitesAdapter = createEntityAdapter({
  selectId: (invite: any) => invite.id,
});

const slice = createSlice({
  name: 'recievedTeamInvites',
  initialState: recievedTeamInvitesAdapter.getInitialState(),
  reducers: {
    updateRecievedTeamInvites: recievedTeamInvitesAdapter.upsertMany,
    addRecievedTeamInvite: recievedTeamInvitesAdapter.addOne,
    getRecievedTeamInvitesSuccess(state, action: PayloadAction<any>) {
      recievedTeamInvitesAdapter.upsertMany(state, action.payload.teamInvites);
      console.log('state in get team invite success', action.payload);
      return state;
    },
    getRecievedTeamInvitesFailed(state, action: PayloadAction<string>) {
      console.log('in get team invite failure ', state, action);
    },
  },
});

export const {
  getRecievedTeamInvitesSuccess,
  getRecievedTeamInvitesFailed,
  addRecievedTeamInvite,
  updateRecievedTeamInvites,
} = slice.actions;
export default slice.reducer;
