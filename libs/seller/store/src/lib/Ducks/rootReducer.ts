import { usersReducer } from './User';
import { workspacesReducer } from './Workspaces';
import { linkedWorkspacesReducer } from './LinkedWorkspaces';
import { channelsReducer } from './ChannelsNew';
import { eventsReducer } from './Events';
import { mediaReducer } from './Media';
import { contactsReducer } from './Contacts';
import { messagesReducer } from './Messages';
import { sessionReducer } from './Session';
import { invitesReducer } from './Invites';
import { invoicesReducer } from './EInvoices';
import { pubnubReducer } from './Pubnub';
import { combineReducers } from '@reduxjs/toolkit';
import { importsReducer } from './Imports';
import { ledgerReducer } from './Ledger';
import { chequeBookReducer } from './ChequeBook';
import { persistReducer } from 'redux-persist';
import { localStorage } from '@zonofi/seller-helpers';
import { downloadsReducer } from './Downloads';
import { hierarchyReducer } from './Hierarchy';
import { groupReducer } from './Groups';
import { onBoardingReducer } from './OnBoarding';
import { authenticationTokenReducer } from './AuthenticationToken';
import { threadsReducer } from './Threads';
import { paymentInvoicesReducer } from './Invoices';
import { ekycReducer } from './Ekyc';
import { paymentReducers } from './Payments';
import { customersReducer } from './Customers';
import { routesReducer } from './Routes';
import { dayBookReducer } from './DayBook';
import { userPreferencesReducer } from './UserPreferences';
import { claimsReducer } from './Claims';
import { ordersReducer } from './Orders';
import { settlementsReducers } from './Settlements';
import { receivePaymentsReducer } from './ReceivePayments';
import { productsReducer } from './Products';
import { Api } from '@zonofi/seller-rtk-store';

const messagesPersistConfig = {
  key: 'messages',
  storage: localStorage,
  blacklist: ['messages'],
};

export default combineReducers({
  [Api.reducerPath]: Api.reducer,
  usersData: usersReducer,
  workspacesData: workspacesReducer,
  threadsData: threadsReducer,
  linkedWorkspacesData: linkedWorkspacesReducer,
  contactsData: contactsReducer,
  messagesData: persistReducer(messagesPersistConfig, messagesReducer),
  invitesData: invitesReducer,
  sessionData: sessionReducer,
  pubnubData: pubnubReducer,
  invoicesData: invoicesReducer,
  eventsData: eventsReducer,
  mediaData: mediaReducer,
  importsData: importsReducer,
  ledgerData: ledgerReducer,
  downloadsData: downloadsReducer,
  chequeBookData: chequeBookReducer,
  hierarchyData: hierarchyReducer,
  groupData: groupReducer,
  onBoardingData: onBoardingReducer,
  authenticationTokenData: authenticationTokenReducer,
  paymentInvoicesData: paymentInvoicesReducer,
  ekycData: ekycReducer,
  paymentsData: paymentReducers,
  customersData: customersReducer,
  routesData: routesReducer,
  dayBookData: dayBookReducer,
  userPreferencesData: userPreferencesReducer,
  claimsData: claimsReducer,
  ordersData: ordersReducer,
  channelsData: channelsReducer,
  settlementsData: settlementsReducers,
  receivePaymentsData: receivePaymentsReducer,
  productData: productsReducer,
});
