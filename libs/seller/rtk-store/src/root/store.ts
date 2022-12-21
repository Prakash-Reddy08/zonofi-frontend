import { configureStore } from '@reduxjs/toolkit';
import { localAppStorage } from './local-storage';
import { persistReducer, persistStore } from 'redux-persist';
import { Api } from '../api/root-api';
import { userSlice } from '../auth';
import { workspaceSlice } from '../workspace';
import appReducer from './appReducer';
import thunk from 'redux-thunk';
import { channelsSlice } from '../channels';
import { kycSlice } from '../kyc';
import { inviteSlice } from '../invite';
import { miscellaneousSlice } from '../miscellaneous';

const persistConfig = {
  key: 'root',
  storage: localAppStorage,
  whitelist: [
    'Api',
    userSlice.name,
    workspaceSlice.name,
    channelsSlice.name,
    kycSlice.name,
    inviteSlice.name,
  ],
  blacklist: ['messagesData', miscellaneousSlice.name],
};

const rootReducer = (state: any, action: any) => {
  if (action.type === 'userAuth/logOut') {
    return appReducer(undefined, action);
  }
  return appReducer(state, action);
};

const pReducer = persistReducer(persistConfig, rootReducer);
//@ts-ignore
const createDebugger = require('redux-flipper').default;

const reduxStore = configureStore({
  reducer: pReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      immutableCheck: false,
      serializableCheck: false,
    }).concat([Api.middleware, thunk, createDebugger()]),
});

export type RootState = ReturnType<typeof store.getState>;
export const persistor = persistStore(reduxStore);
export const store = reduxStore;
export const dispatch = reduxStore?.dispatch;
