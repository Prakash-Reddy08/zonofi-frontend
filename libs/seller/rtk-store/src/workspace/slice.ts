import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { Workspace } from './model';
import { workspaceApi } from './api';

const WORKSPACE_FEATURE_KEY = 'workspace';

interface workspaceState {
  workspace: Workspace;
}
export const initialWorkspaceState: workspaceState = {
  workspace: {
    id: '',
    spaceName: '',
    location: [],
    userId: '',
    createdDate: '',
    updatedDate: '',
    updatedBy: '',
    profilePic: '',
    timeZone: '',
    defaultCurrencyCode: '',
    isoLanguageCode: '',
    isoCountryCode: '',
    workspaceMembers: [],
    channels: [],
    client: [],
    principal: [],
    role: '',
  },
};

export const workspaceSlice = createSlice({
  name: WORKSPACE_FEATURE_KEY,
  initialState: initialWorkspaceState,
  reducers: {
    addWorkspace(state, action: PayloadAction<Workspace>) {
      console.error(action.payload?.id, 'aaaaaa');
      state.workspace = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      workspaceApi.endpoints.getWorkspace.matchFulfilled,
      (state, action) => {
        workspaceSlice.caseReducers.addWorkspace(state, action);
      }
    );
    builder.addMatcher(
      workspaceApi.endpoints.getWorkspace.matchRejected,
      (state, action) => {
        console.error(action.payload, 'errrrrrrr');
      }
    );
  },
});

export const workspaceReducer = workspaceSlice.reducer;

export const { addWorkspace } = workspaceSlice.actions;

const getWorkspaceState = (rootState: RootState): workspaceState =>
  rootState[WORKSPACE_FEATURE_KEY];

export const getWorkspaceId = createSelector(
  getWorkspaceState,
  (state) => state.workspace.id
);

export const getLinkedWorkspaces = createSelector(getWorkspaceState, (state) =>
  state.workspace.principal.find(
    (x) => x.clientWorkspaceId === state.workspace.id
  )
);

export const getWorkspace = createSelector(
  getWorkspaceState,
  (state) => state.workspace
);
