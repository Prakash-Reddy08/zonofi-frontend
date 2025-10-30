import { combineReducers } from '@reduxjs/toolkit';
import { Api } from '../api/root-api';
import { userSlice } from '../auth';
import { invoiceSlice } from '../invoice';
import { toastSlice } from '../toast';
import { userPreferenceSlice } from '../user-preference';
import { workspaceSlice } from '../workspace';
import { customersSlice } from '../customers';
import { filtersSlice } from '../filter';
import { commsSlice } from '../channel';
import { msgSlice } from '../message';
import { threadSlice } from '../thread';
import { wahaSlice } from '../waha';
import { simulatorSlice } from '../simulator/slice';
import { chatWidgetThemeSlice } from '../chat-widget-theme/slice';

const appReducer = combineReducers({
  [Api.reducerPath]: Api.reducer,
  [userSlice.name]: userSlice.reducer,
  [toastSlice.name]: toastSlice.reducer,
  [invoiceSlice.name]: invoiceSlice.reducer,
  [workspaceSlice.name]: workspaceSlice.reducer,
  [userPreferenceSlice.name]: userPreferenceSlice.reducer,
  [customersSlice.name]: customersSlice.reducer,
  [filtersSlice.name]: filtersSlice.reducer,
  [commsSlice.name]: commsSlice.reducer,
  [msgSlice.name]: msgSlice.reducer,
  [threadSlice.name]: threadSlice.reducer,
  [wahaSlice.name]: wahaSlice.reducer,
  [simulatorSlice.name]: simulatorSlice.reducer,
  [chatWidgetThemeSlice.name]: chatWidgetThemeSlice.reducer,
});

export default appReducer;
