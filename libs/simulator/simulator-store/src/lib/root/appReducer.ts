import { combineReducers } from '@reduxjs/toolkit';
import { Api } from '../api/root-api';
import { userSlice } from '../auth';
import { eventsSlice } from '../events';
import { invoiceSlice } from '../invoice';
import { ledgerSlice } from '../ledger';
import { toastSlice } from '../toast';
import { userPreferenceSlice } from '../user-preference';
import { workspaceSlice } from '../workspace';
import { inviteSlice } from '../invite';
import { onboardingSlice } from '../onboarding';
import { linkedWorkspacesSlice } from '../linked-workspaces';
import { miscellaneousSlice } from '../miscellaneous';
import { mediaSlice } from '../media';
import { customersSlice } from '../customers';
import { sessionSlice } from '../session';
import { filtersSlice } from '../filter';
import { hierarchySlice } from '../hierarchy';
import { importsSlice } from '../imports';
import { tableConfigSlice } from '../table-config';
import { commsSlice } from '../channel';
import { msgSlice } from '../message';
import { sellerActionSlice } from '../seller-action';
import { threadSlice } from '../thread';
import { buyerToSellerSlice } from '../buyer-to-seller';
import { wahaSlice } from '../waha';
import { userViewPreferenceSlice } from '../user-view-preference';
import { signupJTBDSlice } from '../signup-jtbd';
import { simulatorSlice } from '../simulator/slice';
import { chatWidgetThemeSlice } from '../chat-widget-theme/slice';

const appReducer = combineReducers({
  [userViewPreferenceSlice.name]: userViewPreferenceSlice.reducer,
  [Api.reducerPath]: Api.reducer,
  [userSlice.name]: userSlice.reducer,
  [toastSlice.name]: toastSlice.reducer,
  [invoiceSlice.name]: invoiceSlice.reducer,
  [workspaceSlice.name]: workspaceSlice.reducer,
  [ledgerSlice.name]: ledgerSlice.reducer,
  [eventsSlice.name]: eventsSlice.reducer,
  [userPreferenceSlice.name]: userPreferenceSlice.reducer,
  [customersSlice.name]: customersSlice.reducer,
  [inviteSlice.name]: inviteSlice.reducer,
  [onboardingSlice.name]: onboardingSlice.reducer,
  [mediaSlice.name]: mediaSlice.reducer,
  [linkedWorkspacesSlice.name]: linkedWorkspacesSlice.reducer,
  [miscellaneousSlice.name]: miscellaneousSlice.reducer,
  [sessionSlice.name]: sessionSlice.reducer,
  [filtersSlice.name]: filtersSlice.reducer,
  [hierarchySlice.name]: hierarchySlice.reducer,
  [importsSlice.name]: importsSlice.reducer,
  [tableConfigSlice.name]: tableConfigSlice.reducer,
  [commsSlice.name]: commsSlice.reducer,
  [msgSlice.name]: msgSlice.reducer,
  [sellerActionSlice.name]: sellerActionSlice.reducer,
  [threadSlice.name]: threadSlice.reducer,
  [buyerToSellerSlice.name]: buyerToSellerSlice.reducer,
  [wahaSlice.name]: wahaSlice.reducer,
  [signupJTBDSlice.name]: signupJTBDSlice.reducer,
  [simulatorSlice.name]: simulatorSlice.reducer,
  [chatWidgetThemeSlice.name]: chatWidgetThemeSlice.reducer,
});

export default appReducer;
