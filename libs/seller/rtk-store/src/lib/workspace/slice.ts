import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { Workspace, Principal } from './model';
import { workspaceApi } from './api';
import _ from 'lodash';
import { kycApi } from '../kyc';
import { KYCStatus } from '@zonofi/shared';
import { invoiceApi } from '../invoice';

const WORKSPACE_FEATURE_KEY = 'workspace';

export interface workspaceState {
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
    updateIsInZonoMoney(state, action: PayloadAction<boolean>) {
      state.workspace.isInZonoMoney = action.payload;
    },
    updateIsPaymentInvoicesAvailable(state, action: PayloadAction<boolean>) {
      state.workspace.isPaymentInvoicesAvailable = action.payload;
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
      kycApi.endpoints.getKycDetails.matchFulfilled,
      (state, action) => {
        const val = action.payload.kycStatus === KYCStatus.APPROVED;
        workspaceSlice.caseReducers.updateIsInZonoMoney(state, {
          ...action,
          payload: val,
        });
      }
    );
    builder.addMatcher(
      invoiceApi.endpoints.getInvoiceList.matchFulfilled,
      (state, action) => {
        const val = action.payload.totalInvoices > 0;
        workspaceSlice.caseReducers.updateIsPaymentInvoicesAvailable(state, {
          ...action,
          payload: val,
        });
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
