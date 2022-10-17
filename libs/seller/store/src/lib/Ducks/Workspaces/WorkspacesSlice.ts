import {
  createEntityAdapter,
  createSlice,
  PayloadAction,
} from '@reduxjs/toolkit';
import { WorkspacePayload } from './Types';

export const workspacesAdapter = createEntityAdapter<WorkspacePayload>({
  // Keep the "all IDs" array sorted based on book titles
  selectId: (workspace) => workspace.id,
});

const workspacesSlice = createSlice({
  name: 'workspaces',
  initialState: workspacesAdapter.getInitialState(),
  reducers: {
    addWorkspace: workspacesAdapter.addOne,
    updateWorkspace: workspacesAdapter.upsertOne,
    updateWorkspaces: workspacesAdapter.upsertMany,
    getWorkspacesSuccess(state, action: PayloadAction<any>) {
      workspacesAdapter.setAll(state, action.payload.workspaces);
      console.log('state in get workspace success', state);
      return state;
    },
    getWorkspacesFailed(state, action: PayloadAction<string>) {
      console.log('in get workspace failure ', state, action);
    },
  },
});

export const {
  addWorkspace,
  updateWorkspace,
  updateWorkspaces,
  // getcataloguesFromServer,
  getWorkspacesSuccess,
  getWorkspacesFailed,
} = workspacesSlice.actions;

export default workspacesSlice.reducer;
