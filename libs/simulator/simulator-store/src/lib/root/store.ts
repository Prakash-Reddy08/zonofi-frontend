import { configureStore, Middleware } from '@reduxjs/toolkit';
import { persistReducer, persistStore } from 'redux-persist';
import { TypedUseSelectorHook, useSelector } from 'react-redux';
import { localAppStorage } from './local-storage';
import { Api } from '../api/root-api';
import { userSlice } from '../auth';
import appReducer from './appReducer';
import { simulatorSlice } from '../simulator';
import { msgSlice } from '../message';

// ✅ Redux Persist Config
const persistConfig = {
  key: 'simulator-root',
  storage: localAppStorage,
  whitelist: [msgSlice.name, userSlice.name, simulatorSlice.name],
  blacklist: [Api.reducerPath],
  timeout: 10000,
};

// ✅ Root reducer with logout reset
const rootReducer = (
  state: ReturnType<typeof appReducer> | undefined,
  action: { type: string }
) => {
  if (action.type === 'userAuth/logOut') {
    return appReducer(undefined, action);
  }
  return appReducer(state, action);
};

const pReducer = persistReducer(persistConfig, rootReducer);

// ✅ Version checking middleware (simplified for simulator)
const checkVersionMiddleware: Middleware = (store) => (next) => (action) => {
  const result = next(action);
  // Add version checking logic if needed
  return result;
};

// ✅ Middleware Setup
const middlewares: Middleware[] = [Api.middleware, checkVersionMiddleware];

// Add Redux Flipper for debugging in development
if (__DEV__) {
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const createDebugger = require('redux-flipper').default;
    middlewares.push(createDebugger());
  } catch (e) {
    // Redux Flipper not available, continue without it
    console.log('Redux Flipper not available');
  }
}

// ✅ Configure Redux Store
const reduxStore = configureStore({
  reducer: pReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      immutableCheck: false,
      serializableCheck: {
        ignoredActions: [
          // Ignore these action types
          'persist/PERSIST',
          'persist/REHYDRATE',
          'persist/PAUSE',
          'persist/PURGE',
          'persist/REGISTER',
        ],
      },
    }).concat(middlewares),
  devTools: __DEV__,
});

// ✅ Exports
export const store = reduxStore;
export const persistor = persistStore(reduxStore);
export const dispatch = reduxStore?.dispatch;

// ✅ Typed Selector Hook
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
