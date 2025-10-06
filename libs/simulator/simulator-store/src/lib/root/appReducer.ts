import { combineReducers } from '@reduxjs/toolkit';
import { Api } from '../api/root-api';
import { userSlice } from '../auth';
import { workspaceSlice } from '../workspace';
import { inviteSlice } from '../invite';
import { linkedWorkspacesSlice } from '../linked-workspaces';
import { miscellaneousSlice } from '../miscellaneous';
import { customersSlice } from '../customers';
import { commsSlice } from '../channel';
import { configSlice } from '../config';
import { simulatorSlice } from '../simulator/slice';
import { chatWidgetThemeSlice } from '../chat-widget-theme/slice';

const appReducer = combineReducers({
  [Api.reducerPath]: Api.reducer,
  [userSlice.name]: userSlice.reducer,
  [workspaceSlice.name]: workspaceSlice.reducer,
  [customersSlice.name]: customersSlice.reducer,
  [inviteSlice.name]: inviteSlice.reducer,
  [linkedWorkspacesSlice.name]: linkedWorkspacesSlice.reducer,
  [miscellaneousSlice.name]: miscellaneousSlice.reducer,
  [commsSlice.name]: commsSlice.reducer,
  [configSlice.name]: configSlice.reducer,
  [simulatorSlice.name]: simulatorSlice.reducer,
  [chatWidgetThemeSlice.name]: chatWidgetThemeSlice.reducer,
});

export default appReducer;
