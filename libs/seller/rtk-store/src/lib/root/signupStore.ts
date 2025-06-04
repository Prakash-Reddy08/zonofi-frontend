import { configureStore, Middleware } from '@reduxjs/toolkit';
import { localAppStorage } from './local-storage';
import { persistReducer, persistStore } from 'redux-persist';
import { Api } from '../api/signup-root-api';
import appReducer from './signupReducer';
import { TypedUseSelectorHook, useSelector } from 'react-redux';

// eslint-disable-next-line @typescript-eslint/no-var-requires
const createDebugger = require('redux-flipper').default;

const persistConfig = {
  key: 'root',
  storage: localAppStorage,
  whitelist: [
  ],
  blacklist: [],
  // stateReconciler: autoMergeLevel2, // Merge new state with persisted state
  timeout: 10000, // for example, 10 seconds
};

const rootReducer = (state: any, action: any) => {
  if (action.type === 'userAuth/logOut') {
    return appReducer(undefined, action);
  }
  return appReducer(state, action);
};


const pReducer = persistReducer(persistConfig, rootReducer);

const middlewares: Middleware[] = [Api.middleware];
if (__DEV__) {
  middlewares.push(createDebugger());
}

const reduxStore = configureStore({
  reducer: pReducer,
  middleware: (gDM) =>
    gDM({
      immutableCheck: false,
      serializableCheck: false,
    }).concat(middlewares),
});

export const store = reduxStore;
export type RootState = ReturnType<typeof store.getState>;
export const persistor = persistStore(reduxStore);
export const dispatch = reduxStore?.dispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
