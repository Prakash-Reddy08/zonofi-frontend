import { createSlice, createEntityAdapter } from '@reduxjs/toolkit';
import {
  getReceivedPrincipalInvite,
  onAcceptReceivedPrincipalInvite,
} from './ReceivedPrincipalInvitesThunk';

interface State {
  isLoading: boolean;
}

const initialState: State = {
  isLoading: false,
};

export const adapter = createEntityAdapter();

const slice = createSlice({
  name: 'receivedPrincipalInvites',
  initialState: adapter.getInitialState(initialState),
  reducers: {
    updateRecievedPrincipalInvites: adapter.upsertMany,
  },
  extraReducers: {
    [getReceivedPrincipalInvite.pending as unknown as string]: (
      state,
      action
    ) => {
      state.isLoading = true;
    },
    [getReceivedPrincipalInvite.fulfilled as unknown as string]: (
      state,
      action
    ) => {
      state.isLoading = false;
      if (action?.payload?.data) {
        adapter.addMany(state, action.payload.data.principalInvites ?? []);
      }
    },
    [getReceivedPrincipalInvite.rejected as unknown as string]: (
      state,
      action
    ) => {
      state.isLoading = false;
    },
    [onAcceptReceivedPrincipalInvite.pending as unknown as string]: (
      state,
      action
    ) => {
      state.isLoading = true;
    },
    [onAcceptReceivedPrincipalInvite.fulfilled as unknown as string]: (
      state,
      action
    ) => {
      state.isLoading = false;
      if (action?.payload?.status === 200) {
        const id = action.meta.arg.inviteId;
        adapter.upsertOne(state, { id, status: 'accepted' });
      }
    },
    [onAcceptReceivedPrincipalInvite.rejected as unknown as string]: (
      state,
      action
    ) => {
      state.isLoading = false;
    },
  },
});

export const { updateRecievedPrincipalInvites } = slice.actions;
export default slice.reducer;
