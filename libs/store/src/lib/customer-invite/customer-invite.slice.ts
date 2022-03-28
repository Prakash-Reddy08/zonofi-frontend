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
    inviteId: "",
    seller: undefined,
    buyer: undefined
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
    },
    updateBuyerWorkSpaceId(state, action: PayloadAction<string>){
      if(state.customerData && state.customerData.buyer){
       state.customerData.buyer.workspaceId = action.payload
      }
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

export const {  onSuccess, updateLastlinkClicked , updateBuyerWorkSpaceId} = customerInviteSlice.actions;


export const getCustomerInviteState = (rootState: CustInviteRootState): CustomerInviteState =>
  rootState[CUSTOMER_INVITE_FEATURE_KEY];

export const getCustomerInvite = createSelector(getCustomerInviteState,(state) => state.customerData)

export const getLastLinkClicked = createSelector(getCustomerInviteState,(state) => state?.lastLinkClicked)
