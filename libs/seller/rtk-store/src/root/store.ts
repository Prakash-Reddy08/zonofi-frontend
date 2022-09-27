import { configureStore } from '@reduxjs/toolkit';
import { localAppStorage } from '@zonofi/zono-money-helpers';
import { persistReducer, persistStore } from 'redux-persist';
import { sellerApi } from '../api/root-api';
import { userSlice } from '../auth';
import appReducer from './appReducer';

const persistConfig = {
  key: 'root',
  storage: localAppStorage,
  whitelist: ['sellerApi', userSlice.name]
};

const rootReducer = (state: any, action: any) => {
  return appReducer(state, action);
};

const pReducer = persistReducer(persistConfig, rootReducer);

const reduxStore = configureStore({
  reducer: pReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      immutableCheck: false,
      serializableCheck: false
    }).concat(sellerApi.middleware)
});

export const sellerPersistor = persistStore(reduxStore);
export const sellerStore = reduxStore;
