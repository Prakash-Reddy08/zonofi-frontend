import {
  createEntityAdapter,
  createSelector,
  createSlice,
  PayloadAction,
} from '@reduxjs/toolkit';
import { RootState, store } from '../root';
import { Workspace, Principal } from './model';
import { workspaceApi } from './api';
import _ from 'lodash';

const WORKSPACE_FEATURE_KEY = 'workspace';

interface workspaceState {
  workspace: Workspace;
  workspaces: Workspace[];
  selectedPrincipal: Principal | undefined;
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
  workspaces: [],
  selectedPrincipal: {
    id: '',
    principalWorkspaceId: '',
    clientWorkspaceId: '',
    spaceName: '',
    profilePic: '',
    address: '',
    createdDate: '',
    updatedDate: '',
    channels: [],
    inviteId: '',
  },
};

export const workspaceSlice = createSlice({
  name: WORKSPACE_FEATURE_KEY,
  initialState: initialWorkspaceState,
  reducers: {
    addWorkspace(state, action: PayloadAction<Workspace[]>) {
      if (!_.isEmpty(action.payload)) {
        state.workspace = action.payload[0];
        state.workspaces = action.payload;
        state.selectedPrincipal = action.payload[0]?.principal?.find(
          (x) => x.clientWorkspaceId === action.payload[0].id
        );
      }
    },
    selectWorkspace(state, action: PayloadAction<Workspace>) {
      if (!_.isEmpty(action.payload)) {
        state.workspace = action.payload;
        state.selectedPrincipal = action.payload.principal?.find(
          (x) => x.clientWorkspaceId === action.payload.id
        );
      }
    },
    selectPrincipal(state, action: PayloadAction<Principal>) {
      state.selectedPrincipal = action?.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      workspaceApi.endpoints.getWorkspace.matchFulfilled,
      (state, action) => {
        workspaceSlice.caseReducers.addWorkspace(state, action);
      }
    );
  },
});

export const workspaceReducer = workspaceSlice.reducer;

export const { addWorkspace, selectPrincipal, selectWorkspace } =
  workspaceSlice.actions;

const getWorkspaceState = (rootState: RootState): workspaceState =>
  rootState[WORKSPACE_FEATURE_KEY];

export const getWorkspaceId = createSelector(
  getWorkspaceState,
  (state) => state?.workspace?.id
);

export const getSelectedPrincipal = createSelector(
  getWorkspaceState,
  (state) => state.selectedPrincipal
);

export const getLinkedWorkspaces = createSelector(getWorkspaceState, (state) =>
  state.workspace?.principal?.filter(
    (x) => x.clientWorkspaceId === state.workspace.id
  )
);

export const getChannels = createSelector(
  getWorkspaceState,
  (state) => state.workspace.channels
);

export const getWorkspace = createSelector(
  getWorkspaceState,
  (state) => state.workspace
);

export const getWorkspaces = createSelector(
  getWorkspaceState,
  (state) => state?.workspaces
);

export const workspaceAdapter = createEntityAdapter<Workspace>({
  selectId: (workspace) => workspace.id,
});

export const workspaceSelectors = workspaceAdapter.getSelectors(
  //@ts-ignore
  (state: RootState) => state.workspace
);

export const getWorkspaceCount = () => {
  return store.getState().workspace.workspaces.length;
};

export const getIsInZonoMoney = () => {
  return store.getState().workspace.workspace.isInZonoMoney ?? false;
};
