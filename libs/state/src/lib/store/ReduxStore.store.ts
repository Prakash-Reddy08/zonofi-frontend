import { localAppStorage } from '@zonofi/helpers';
import React from 'react';
import appReducer from './AppReducer';
import {
  FLUSH,
  PAUSE,
  PERSIST,
  persistReducer,
  persistStore,
  PURGE,
  REGISTER,
  REHYDRATE,
} from 'redux-persist';
import { configureStore } from '@reduxjs/toolkit';
import { zonoApi } from '../api';



// export const appConfigureStore = () => {
  const persistConfig = {
    key: 'root',
    storage: localAppStorage,
    // whitelist: [
    //     'userAuth'
    // ]
  };

  const rootReducer = (state: any, action: any) => {
    return appReducer(state, action);
  };

  const pReducer = persistReducer(persistConfig, rootReducer);

 const reduxStore = configureStore({
    reducer: pReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: {
          ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
        },
      }).concat(zonoApi.middleware),
    // preloadedState: initialState,
  });

//   return {
    // dispatch: store.dispatch,
    // getState: store.getState,
    export const persistor = persistStore(reduxStore)
    export const store = reduxStore
//   };
// };