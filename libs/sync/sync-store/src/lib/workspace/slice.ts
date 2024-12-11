import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { Role, Workspace} from './model';
import _ from 'lodash';
import { workspaceApi } from './api';

const WORKSPACE_FEATURE_KEY = 'workspace';

export interface workspaceState {
  workspace: Workspace;
  workspaces: Workspace[];
  myCompany: string;
}

export const initialWorkspaceState: workspaceState = {
  workspace: {
    id: '',
    spaceName: '',
    code: '',
    location: null,
    address: null,
    userId: '',
    createdDate: null,
    updatedDate: "",
    updatedBy: null,
    profilePic: null,
    timeZone: '',
    isBuyer: false,
    isSeller: false,
    defaultCurrencyCode: '',
    isoLanguageCode: null,
    isoCountryCode: null,
    businessDetails: {
      id: '',
      companyName: '',
      referenceCode: null,
      companyEmail: '',
      gstin: '',
      businessPAN: null,
      mobile: null,
      physicalAddress: {
        postcode: '',
        city: '',
        state: '',
        neighborhood: '',
        formatted: '',
        suburb: ''
      },
      gstPortalUserName: null,
      legalName: '',
      workspaceId: '',
      createdDate: '',
      updatedDate: '',
      isSandBox: false,
      isAutoInvoiceComm: false,
      communicationHierarchy: null,
      routeHierarchy: null,
      companyRefCode: ''
    },
    user: {
      mobile: '',
      firstName: '',
      lastName: '',
      id: '',
      role: '',
      userType: '',
      token: '',
      refreshToken: '',
      isVerified: false,
      integrationToken: '',
      workspaceId: ''
    },
    workspaceMembers: [],
    client: [],
    role: Role.Admin
  },
  workspaces: [],
  myCompany: '',
};

export const workspaceSlice = createSlice({
  name: WORKSPACE_FEATURE_KEY,
  initialState: initialWorkspaceState,
  reducers: {
    addWorkspace(state, action: PayloadAction<Workspace[]>) {
      if (!_.isEmpty(action.payload)) {
        state.workspace = action.payload[0];
        state.workspaces = action.payload;
         }
    },
    updateMyCompany(state, action : PayloadAction<string>){
      state.myCompany = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      workspaceApi.endpoints.getWorkspace.matchFulfilled,
      (state,action) => {
        workspaceSlice.caseReducers.addWorkspace(state,action)
      }
    )
  }  
});

export const workspaceReducer = workspaceSlice.reducer;

export const {
  addWorkspace,
  updateMyCompany,
} = workspaceSlice.actions;

const getWorkspaceState = (rootState: RootState): workspaceState =>
  rootState[WORKSPACE_FEATURE_KEY];

export const getWorkspaceId = createSelector(
  getWorkspaceState,
  (state) => state?.workspace?.id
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

export const getMyCompanyName =  createSelector(
  getWorkspaceState,
  (state) => state.myCompany
);
