import { configureStore } from '@reduxjs/toolkit';
import { localAppStorage } from '@zonofi/helpers';
import { persistReducer, persistStore } from 'redux-persist';
import { zonoApi } from '../api/zonoApi';
import appReducer from './AppReducer';

const persistConfig = {
  key: 'root',
  storage: localAppStorage,
  whitelist: ['usersData'],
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
      serializableCheck: false,
    }).concat(zonoApi.middleware),
});

export const sellerPersistor = persistStore(reduxStore);
export const sellerStore = reduxStore;
