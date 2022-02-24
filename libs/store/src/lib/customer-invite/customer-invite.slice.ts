import {
  createAsyncThunk,
  createSelector,
  createSlice,
  PayloadAction,
} from '@reduxjs/toolkit';
import { customerInviteApi } from './customer-invite-api';
import { CustomerInviteResponse, CustInviteRootState, LastLinkClicked } from './customer-invite.interface';

export const CUSTOMER_INVITE_FEATURE_KEY = 'customerInvite';

export interface CustomerInviteState{

  customerData: CustomerInviteResponse,
  error : string,
  lastLinkClicked:  LastLinkClicked
};

export const initialCustomerInviteState: CustomerInviteState = {
 
  customerData : {
    customerId : "",
    workspaceName : "",
    customerCode: "",
    profilePic: null,
    senderWorkspaceId: "",
    mobileNumber: "",
    customerName : ""
  },
  error : '',
  lastLinkClicked: {
    path: '',
    inviteId: ''
  }
};
export const customerInviteSlice = createSlice({
  name: CUSTOMER_INVITE_FEATURE_KEY,
  initialState: initialCustomerInviteState,
  reducers: {
    onSuccess(state, action: PayloadAction<CustomerInviteResponse>) {
      state.customerData = action.payload
    },
    updateLastlinkClicked (state, action : PayloadAction<LastLinkClicked>){
      state.lastLinkClicked = action.payload
    }
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      customerInviteApi.endpoints.getCustomerInviteDeatils.matchFulfilled,
      (state, action) => {
        customerInviteSlice.caseReducers.onSuccess(state, action);
      }
    );
  },
});

export const customerInviteReducer = customerInviteSlice.reducer;

export const {  onSuccess, updateLastlinkClicked } = customerInviteSlice.actions;


export const getCustomerInviteState = (rootState: CustInviteRootState): CustomerInviteState =>
  rootState[CUSTOMER_INVITE_FEATURE_KEY];

export const getCustomerInvite = createSelector(getCustomerInviteState,(state) => state.customerData)

export const getLastLinkClicked = createSelector(getCustomerInviteState,(state) => state?.lastLinkClicked)
