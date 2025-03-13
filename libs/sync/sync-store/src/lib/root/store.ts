import { configureStore } from '@reduxjs/toolkit';
import { persistReducer, persistStore } from 'redux-persist';
import { Api } from '../api/root-api';
import appReducer from './appReducer';
import { TypedUseSelectorHook, useSelector } from 'react-redux';
import localforage from 'localforage';
import { userSlice } from '../auth';
import { workspaceSlice } from '../workspace';

const rootReducer = (state: any, action: any) => {
  if (action.type === 'userAuth/logOut') {
    return appReducer(undefined, action);
  }
  return appReducer(state, action);
};

const persistConfig = {
  key: 'root',
  storage: localforage,
  whitelist: [userSlice.name, workspaceSlice.name],
  blacklist: [Api.reducerPath],
  timeout: 10000,
};

const pReducer = persistReducer(persistConfig, rootReducer);

const middlewares = [Api.middleware];

const reduxStore = configureStore({
  reducer: pReducer,
  // devTools: true,
  middleware: (gDM) =>
    gDM({
      immutableCheck: false,
      serializableCheck: false,
    }).concat(middlewares),
});

export type RootState = ReturnType<typeof store.getState>;
export const persistor = persistStore(reduxStore);
export const store = reduxStore;
export const dispatch = reduxStore?.dispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
