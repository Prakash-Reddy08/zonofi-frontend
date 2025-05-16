import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { Workspace, Principal, WorkSpaceBusinessDetails } from './model';
import _, { create } from 'lodash';

const WORKSPACE_FEATURE_KEY = 'workspace';

export type Expanded = 'panel1' | 'panel2' | 'panel3' | 'panel4' | null;
export interface workspaceState {
  workspace: Workspace;
  workspaces: Workspace[];
  userInviteId: string;
  selectedPrincipal: Principal | undefined;
  showChecklistSidebar: boolean;
  isSidebarStateChanged: boolean;
  checklistItemCompleted: any;
  checklistSidebarCompletionStatus: any;
  checklistTemplateSidebar: any;
  activeChecklistTaskItem: string;
  expandPanelFromHomeScreen: Expanded;
  pauseTourRun: boolean;
  currentTourStepIndex: number;
  closeDrawer: 'add' | 'details' | null;
  showChecklistCompletionModal: {
    completedChecklist:
      | 'Build Customer List'
      | 'Create Your Digital Catalog'
      | 'Set Up WABA'
      | 'Launch Your Campaign'
      | null;
  };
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
    isSelfService: false,
    isSellerTeamOwner: false,
    workspaceMembers: [],
    client: [],
    principal: [],
    role: '',
    isBuyer: false,
    isSeller: false,
    code: '',
  },
  userInviteId: '',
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
    inviteId: '',
    dlNumber: '',
    dlExpiry: '',
  },
  showChecklistSidebar: false,
  isSidebarStateChanged: false,
  checklistItemCompleted: {},
  checklistSidebarCompletionStatus: {},
  checklistTemplateSidebar: [],
  activeChecklistTaskItem: '',
  expandPanelFromHomeScreen: null,
  pauseTourRun: false,
  currentTourStepIndex: 0,
  closeDrawer: null,
  showChecklistCompletionModal: { completedChecklist: null },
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
    updateIsInZonoMoney(state, action: PayloadAction<boolean>) {
      state.workspace.isInZonoMoney = action.payload;
    },
    updateSpaceName(state, action: PayloadAction<string>) {
      state.workspace.spaceName = action.payload;
    },
    updateWorkspaceBusinessDetails(
      state,
      action: PayloadAction<WorkSpaceBusinessDetails>
    ) {
      state.workspace.businessDetails = {
        ...state.workspace.businessDetails,
        ...action.payload,
      };
    },
    updateIsPaymentInvoicesAvailable(state, action: PayloadAction<boolean>) {
      state.workspace.isPaymentInvoicesAvailable = action.payload;
    },
    updateUserInviteId(state, action: PayloadAction<string>) {
      state.userInviteId = action.payload;
    },
    clearWorkspaceData(state) {
      state.workspace = initialWorkspaceState.workspace;
      state.workspaces = initialWorkspaceState.workspaces;
      state.selectedPrincipal = initialWorkspaceState.selectedPrincipal;
    },
    updateShowChecklistSidebar(state, action: PayloadAction<boolean>) {
      state.showChecklistSidebar = action.payload;
    },
    updateIsSidebarStateChanged(state, action: PayloadAction<boolean>) {
      state.isSidebarStateChanged = action.payload;
    },
    updateChecklistItemCompleted(state, action: PayloadAction<any>) {
      state.checklistItemCompleted = action.payload;
    },
    updateChecklistSidebarCompletionStatus(state, action: PayloadAction<any>) {
      state.checklistSidebarCompletionStatus = action.payload;
    },
    updateChecklistTemplateSidebar(state, action: PayloadAction<any>) {
      state.checklistTemplateSidebar = action.payload;
    },
    updateActiveChecklistTaskItem(state, action: PayloadAction<string>) {
      state.activeChecklistTaskItem = action.payload;
    },
    updateExpandPanelFromHomeScreen(state, action: PayloadAction<Expanded>) {
      state.expandPanelFromHomeScreen = action.payload;
    },
    updatePauseTourRun(state, action: PayloadAction<boolean>) {
      state.pauseTourRun = action.payload;
    },
    updateCurrentTourStepIndex(state, action: PayloadAction<number>) {
      state.currentTourStepIndex = action.payload;
    },
    updateCloseDrawer(state, action: PayloadAction<'add' | 'details' | null>) {
      state.closeDrawer = action.payload;
    },
    updateShowChecklistCompletionModal(state, action: PayloadAction<any>) {
      state.showChecklistCompletionModal = action.payload;
    },
  },
});

export const workspaceReducer = workspaceSlice.reducer;

export const {
  addWorkspace,
  selectPrincipal,
  selectWorkspace,
  clearWorkspaceData,
  updateSpaceName,
  updateWorkspaceBusinessDetails,
  updateUserInviteId,
  updateShowChecklistSidebar,
  updateIsSidebarStateChanged,
  updateChecklistItemCompleted,
  updateChecklistSidebarCompletionStatus,
  updateChecklistTemplateSidebar,
  updateActiveChecklistTaskItem,
  updateExpandPanelFromHomeScreen,
  updatePauseTourRun,
  updateCurrentTourStepIndex,
  updateCloseDrawer,
  updateShowChecklistCompletionModal,
} = workspaceSlice.actions;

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

export const getWorkspace = createSelector(
  getWorkspaceState,
  (state) => state.workspace
);

export const getWorkspaces = createSelector(
  getWorkspaceState,
  (state) => state?.workspaces
);

export const getWorkspaceTimezone = createSelector(
  getWorkspaceState,
  (state) => state.workspace?.timeZone
);

export const getUserInviteId = createSelector(
  getWorkspaceState,
  (state) => state.userInviteId
);

export const getBuyerOrSeller = createSelector(getWorkspaceState, (state) => {
  if (state.workspace.isBuyer && state.workspace.isSeller) return 'both';
  if (state.workspace.isSeller) return 'seller';
  return 'buyer';
});

export const getShowChecklistSidebar = createSelector(
  getWorkspaceState,
  (state) => state.showChecklistSidebar
);
export const isSidebarStateChanged = createSelector(
  getWorkspaceState,
  (state) => state.isSidebarStateChanged
);
export const getChecklistItemCompleted = createSelector(
  getWorkspaceState,
  (state) => state.checklistItemCompleted
);
export const getChecklistSidebarCompletionStatus = createSelector(
  getWorkspaceState,
  (state) => state.checklistSidebarCompletionStatus
);
export const getChecklistTemplateSideabar = createSelector(
  getWorkspaceState,
  (state) => state.checklistTemplateSidebar
);
export const getActiveChecklistTaskItem = createSelector(
  getWorkspaceState,
  (state) => state.activeChecklistTaskItem
);
export const getExpandPanelFromHomeScreen = createSelector(
  getWorkspaceState,
  (state) => state.expandPanelFromHomeScreen
);
export const getPauseTourRun = createSelector(
  getWorkspaceState,
  (state) => state.pauseTourRun
);
export const getCurrentTourStepIndex = createSelector(
  getWorkspaceState,
  (state) => state.currentTourStepIndex
);
export const getCloseDrawer = createSelector(
  getWorkspaceState,
  (state) => state.closeDrawer
);
export const getShowChecklistCompletionModal = createSelector(
  getWorkspaceState,
  (state) => state.showChecklistCompletionModal
);
