import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import moment from 'moment';
import { RootState } from '../../root/ReduxStore';
import {
  SelectedDateFilter,
  SelectedDateFilterType,
  SelectedPrincipal,
  SelectedPreferences,
  PaymentPreferences,
  Toast,
  CustomerBankDetails,
} from './userPreferencesModel';

const USER_PREFERENCES_STATE_KEY = 'UserPreferences';
export interface UserPreferencesState {
  selectedDateFilters: SelectedDateFilters;
  dayBookLastRefreshedDateTime: number;
  homePageLastRefreshedDateTime: number;
  threadsLastRefreshedDateTime: number;
  channelsLastRefreshedDateTime: number;
  selectedPrincipalAccount: SelectedPrincipal;
  selectedPreferences: SelectedPreferences;
  paymentPreferences: PaymentPreferences;
  toast: Toast;
  customerBankDetails: CustomerBankDetails[];
  commerceAppParams: {
    route: string;
    queryParams: string;
    cartCount: number;
  };
  retryPolicies: {
    [id: string]: {
      count: number;
      time: number;
    };
  };
}

type SelectedDateFilters = { [id: string]: SelectedDateFilter };

const initialState: UserPreferencesState = {
  selectedDateFilters: {
    [SelectedDateFilterType.INVOICE]: {
      endDate: moment().endOf('week').format('DD/MM/YYYY'),
      startDate: moment().startOf('week').format('DD/MM/YYYY'),
      type: 'This Week',
    },
    [SelectedDateFilterType.PAYMENT]: {
      endDate: moment().endOf('week').format('DD/MM/YYYY'),
      startDate: moment().startOf('week').format('DD/MM/YYYY'),
      type: 'This Week',
    },
    [SelectedDateFilterType.DAYBOOK]: {
      endDate: moment().format('DD/MM/YYYY'),
      startDate: moment().format('DD/MM/YYYY'),
      type: 'Today',
    },
    [SelectedDateFilterType.DUE_BY_CUSTOMER]: {
      endDate: moment().format('DD/MM/YYYY'),
      startDate: moment().format('DD/MM/YYYY'),
      type: 'Today',
    },
    [SelectedDateFilterType.DUE_BY_ROUTE]: {
      endDate: moment().format('DD/MM/YYYY'),
      startDate: moment().format('DD/MM/YYYY'),
      type: 'Today',
    },
    [SelectedDateFilterType.TEAM_MEMBER_COLLECTION]: {
      endDate: moment().format('DD/MM/YYYY'),
      startDate: moment().format('DD/MM/YYYY'),
      type: 'Today',
    },
    [SelectedDateFilterType.TEAM_MEMBER_COLLECTION_SUMMARY]: {
      endDate: moment().format('DD/MM/YYYY'),
      startDate: moment().format('DD/MM/YYYY'),
      type: 'Today',
    },
    [SelectedDateFilterType.HOME]: {
      endDate: moment().endOf('week').format('DD/MM/YYYY'),
      startDate: moment().startOf('week').format('DD/MM/YYYY'),
      type: 'This Week',
    },
    [SelectedDateFilterType.SETTLEMENT]: {
      endDate: moment().endOf('month').format('DD/MM/YYYY'),
      startDate: moment().startOf('month').format('DD/MM/YYYY'),
      type: 'This Month',
    },
    [SelectedDateFilterType.CUSTOMER_LEDGER_SUMMARY]: {
      endDate: moment().format('DD/MM/YYYY'),
      startDate: moment().format('DD/MM/YYYY'),
      type: 'Today',
    },
    [SelectedDateFilterType.OUTSTANDING_TEAM_MEMBER_SUMMARY]: {
      endDate: moment().format('DD/MM/YYYY'),
      startDate: moment().format('DD/MM/YYYY'),
      type: 'Today',
    },
    [SelectedDateFilterType.OUTSTANDING_ROUTE_SUMMARY]: {
      endDate: moment().format('DD/MM/YYYY'),
      startDate: moment().format('DD/MM/YYYY'),
      type: 'Today',
    },
    [SelectedDateFilterType.SETTLEMENT]: {
      endDate: moment().endOf('month').format('DD/MM/YYYY'),
      startDate: moment().startOf('month').format('DD/MM/YYYY'),
      type: 'This Month',
    },
    [SelectedDateFilterType.CUSTOMER_LEDGER_SUMMARY]: {
      endDate: moment().format('DD/MM/YYYY'),
      startDate: moment().format('DD/MM/YYYY'),
      type: 'Today',
    },
    [SelectedDateFilterType.OUTSTANDING_TEAM_MEMBER_SUMMARY]: {
      endDate: moment().format('DD/MM/YYYY'),
      startDate: moment().format('DD/MM/YYYY'),
      type: 'Today',
    },
    [SelectedDateFilterType.OUTSTANDING_ROUTE_SUMMARY]: {
      endDate: moment().format('DD/MM/YYYY'),
      startDate: moment().format('DD/MM/YYYY'),
      type: 'Today',
    },
    [SelectedDateFilterType.TEAM_MEMBER_OUTSTANDING]: {
      endDate: moment().format('DD/MM/YYYY'),
      startDate: moment().format('DD/MM/YYYY'),
      type: 'Today',
    },
    [SelectedDateFilterType.RECEIVE_PAYMENTS]: {
      endDate: moment().endOf('month').format('DD/MM/YYYY'),
      startDate: moment().startOf('month').format('DD/MM/YYYY'),
      type: 'This Month',
    },
    [SelectedDateFilterType.SALES_INVOICE]: {
      endDate: moment().endOf('week').format('DD/MM/YYYY'),
      startDate: moment().startOf('week').format('DD/MM/YYYY'),
      type: 'This Week',
    },
  },
  dayBookLastRefreshedDateTime: null,
  homePageLastRefreshedDateTime: null,
  channelsLastRefreshedDateTime: null,
  threadsLastRefreshedDateTime: null,
  selectedPrincipalAccount: {
    customerName: '',
    id: '',
    inviteId: '',
    principalWorkspaceId: '',
    spaceName: '',
    workspaceId: '',
    referenceNumber: 0,
  },
  selectedPreferences: {
    activeTab: 'COMMUNICATION',
  },
  paymentPreferences: {
    upi: false,
    netBanking: false,
    wallet: false,
    creditCard: false,
    debitCard: false,
  },
  toast: { canDisplay: false, title: '', message: '', colorCode: '' },
  customerBankDetails: [
    {
      bankName: '',
      IFSCCode: '',
      accountHolderName: '',
      accountNumber: '',
    },
  ],
  commerceAppParams: {
    route: '',
    queryParams: '',
    cartCount: 0,
  },
  retryPolicies: {},
};

const userPreferencesSlice = createSlice({
  name: USER_PREFERENCES_STATE_KEY,
  initialState,
  reducers: {
    updateFilterInfo(state, action: PayloadAction<SelectedDateFilter>) {
      state.selectedDateFilters[action.payload.segment] = action.payload;
    },
    updateDayBookLastRefreshedDateTime(state, action: PayloadAction<number>) {
      state.dayBookLastRefreshedDateTime = action.payload;
    },
    updateHomePageLastRefreshedDateTime(state, action: PayloadAction<number>) {
      state.homePageLastRefreshedDateTime = action.payload;
    },
    updateChannelsLastRefreshedDateTime(state, action: PayloadAction<number>) {
      state.channelsLastRefreshedDateTime = action.payload;
    },
    updateThreadsLastRefreshedDateTime(state, action: PayloadAction<number>) {
      state.threadsLastRefreshedDateTime = action.payload;
    },
    updateSelectedPrincipal(state, action: PayloadAction<SelectedPrincipal>) {
      state.selectedPrincipalAccount = action.payload;
    },
    updateSelectedPreferences(
      state,
      action: PayloadAction<SelectedPreferences>
    ) {
      state.selectedPreferences = action.payload;
    },
    updatePaymentPreferences(state, action: PayloadAction<PaymentPreferences>) {
      console.log('updatePaymentPreferences', action);
      state.paymentPreferences = action.payload;
    },
    showToast(state, action: PayloadAction<Toast>) {
      state.toast = action?.payload;
    },
    hideToast(state) {
      state.toast.canDisplay = false;
    },
    updateBankDetails(state, action: PayloadAction<CustomerBankDetails[]>) {
      state.customerBankDetails = action.payload;
    },
    updateCommerceAppParams(
      state,
      action: PayloadAction<{
        route: string;
        queryParams: string;
        cartCount: number;
      }>
    ) {
      state.commerceAppParams = action.payload;
    },
    updateRetryPolicy(
      state,
      action: PayloadAction<{
        id: string;
        params: {
          count: number;
          time: number;
        };
      }>
    ) {
      state.retryPolicies[action.payload.id] = action.payload.params;
    },
  },
});

export const getUserPreferencesState = createSelector(
  (state: RootState) => state.userPreferencesData.userPreferences,
  (userPreferencesState: UserPreferencesState) => {
    return userPreferencesState;
  }
);
export const getDayBookLastRefreshedDateTime = createSelector(
  (state: RootState) =>
    state?.userPreferencesData?.userPreferences?.dayBookLastRefreshedDateTime,
  (lastRefreshedDateTime: number) => {
    return lastRefreshedDateTime;
  }
);
export const getHomePageLastRefreshedDateTime = createSelector(
  (state: RootState) =>
    state?.userPreferencesData?.userPreferences?.homePageLastRefreshedDateTime,
  (lastRefreshedDateTime: number) => {
    return lastRefreshedDateTime;
  }
);
export const getChannelsLastRefreshedDateTime = createSelector(
  (state: RootState) =>
    state?.userPreferencesData?.userPreferences?.channelsLastRefreshedDateTime,
  (lastRefreshedDateTime: number) => {
    return lastRefreshedDateTime;
  }
);
export const getThreadsLastRefreshedDateTime = createSelector(
  (state: RootState) =>
    state?.userPreferencesData?.userPreferences?.threadsLastRefreshedDateTime,
  (lastRefreshedDateTime: number) => {
    return lastRefreshedDateTime;
  }
);

export const getSelectedPrincipal = createSelector(
  (state: RootState) =>
    state?.userPreferencesData?.userPreferences?.selectedPrincipalAccount,
  (selectedPrincipalAccount: SelectedPrincipal) => {
    return selectedPrincipalAccount;
  }
);

export const getPaymentPreferences = createSelector(
  (state: RootState) =>
    state?.userPreferencesData?.userPreferences?.paymentPreferences,
  (PaymentPreferences: PaymentPreferences) => {
    return PaymentPreferences;
  }
);

export const getToastState = createSelector(
  (state: RootState) => state.userPreferencesData.userPreferences,
  (state: UserPreferencesState) => state.toast
);

export const getBankAccountDetails = createSelector(
  (state: RootState) => state?.userPreferencesData?.customerBankDetails,
  (CustomerBankDetails: CustomerBankDetails) => {
    return CustomerBankDetails;
  }
);

export const getCommerceAppParams = createSelector(
  (state: RootState) =>
    state?.userPreferencesData?.userPreferences?.commerceAppParams,
  (commerceAppParams: {
    route: string;
    queryParams: string;
    cartCount: number;
  }) => {
    return commerceAppParams;
  }
);

export const selectRetryPolicy = createSelector(
  [
    (state) => state?.userPreferencesData?.userPreferences?.retryPolicies,
    (state, filter) => filter,
  ],
  (items, filter: string) => {
    return (
      items[filter] || {
        count: 0,
        time: moment().valueOf(),
      }
    );
  }
);

export const {
  updateFilterInfo,
  updateDayBookLastRefreshedDateTime,
  updateHomePageLastRefreshedDateTime,
  updateChannelsLastRefreshedDateTime,
  updateThreadsLastRefreshedDateTime,
  updateSelectedPrincipal,
  updateSelectedPreferences,
  updatePaymentPreferences,
  showToast,
  hideToast,
  updateBankDetails,
  updateCommerceAppParams,
  updateRetryPolicy,
} = userPreferencesSlice.actions;

export default userPreferencesSlice.reducer;
