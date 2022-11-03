import { configureStore } from '@reduxjs/toolkit';
import { localAppStorage } from '@zonofi/zono-money-helpers';
import { persistReducer, persistStore } from 'redux-persist';
import { Api } from '../api/root-api';
import { userSlice } from '../auth';
import { workspaceSlice } from '../workspace';
import appReducer from './appReducer';
import thunk from 'redux-thunk';

const persistConfig = {
  key: 'root',
  storage: localAppStorage,
  whitelist: ['Api', userSlice.name, workspaceSlice.name],
};

const rootReducer = (state: any, action: any) => {
  if (action.type === 'userAuth/logOut') {
    return appReducer(undefined, action);
  }
  return appReducer(state, action);
};

const pReducer = persistReducer(persistConfig, rootReducer);

const reduxStore = configureStore({
  reducer: pReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      immutableCheck: false,
      serializableCheck: false,
    }).concat([Api.middleware, thunk]),
});

export const persistor = persistStore(reduxStore);
export const store = reduxStore;
export const dispatch = reduxStore?.dispatch;
