import { createEntityAdapter, createSlice } from '@reduxjs/toolkit';
// import {progressImportsSlice} from '../ProgressImports/ProgressImportslice';
// import {getProgressInvoiceById} from '../ProgressImports/ProgressImportselectors';

export const inviteAdapter = createEntityAdapter({
  // Keep the "all IDs" array sorted based on book titles
  selectId: (invite) => invite?.id,
});

export const onBoardingSlice = createSlice({
  name: 'invites',
  initialState: inviteAdapter.getInitialState(),
  reducers: {
    addInvite(state, action) {
      console.log('addEvent', action.payload);
      inviteAdapter.addOne(state, action.payload);
      return state;
    },
    addInvites: inviteAdapter.addMany,
    updateInvite: inviteAdapter.upsertOne,
    updateInvites: inviteAdapter.upsertMany,
    removeInvite: inviteAdapter.removeOne,
    removeInvites: inviteAdapter.removeMany,
    getInvitesSuccess(state, action) {
      console.log('in get Import success', state, action);

      inviteAdapter.addOne(state, action.payload);

      console.log('state', state);
      return state;
    },
    getInviteAdapterFailed(state, action) {
      console.log('in get Import failure', state, action);
    },
  },
});

export const {
  addInvite,
  addInvites,
  updateInvite,
  updateInvites,
  removeInvite,
  removeInvites,
  getInvitesSuccess,
  getInvitesFailed,
} = onBoardingSlice.actions;

export default onBoardingSlice.reducer;
