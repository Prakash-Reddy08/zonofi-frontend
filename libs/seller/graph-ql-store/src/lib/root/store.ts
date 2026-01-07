import { configureStore } from '@reduxjs/toolkit';
import { persistReducer, persistStore } from 'redux-persist';
import { Api } from '../api/root-api';
import appReducer from './app-reducer';
import { localAppStorage } from './local-storage';

export const store = configureStore({
  reducer: persistReducer(
    {
      key: 'root',
      storage: localAppStorage,
      blacklist: [Api.reducerPath],
      timeout: 10000,
    },
    appReducer
  ),
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      immutableCheck: false,
      serializableCheck: false,
    }).concat(Api.middleware),
  devTools: __DEV__,
});

export type AppDispatch = typeof store.dispatch;
export const dispatch = store.dispatch;
export const persistor = persistStore(store);
