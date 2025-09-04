import { configureStore, Middleware } from '@reduxjs/toolkit';
import { combineReducers } from '@reduxjs/toolkit';
import { Api } from './api';
import { isWeb } from '@zonofi/common';
import { persistReducer, persistStore } from 'redux-persist';
import { TypedUseSelectorHook, useSelector } from 'react-redux';
import { simpleSlice } from './slice';

const appReducer = combineReducers({
  [Api.reducerPath]: Api.reducer,
  [simpleSlice.name]: simpleSlice.reducer,
});

const rootReducer = (state: any, action: any) => {
  if (action.type === 'userAuth/logOut') {
    return appReducer(undefined, action);
  }
  return appReducer(state, action);
};

const middlewares: Middleware[] = [Api.middleware];

const createEnhancers = (getDefaultEnhancers: any) => {
  if (__DEV__ && !isWeb()) {
    const reactotron =
      require('../../../../../tools/reactotron-config').default;
    return getDefaultEnhancers().concat(reactotron.createEnhancer());
  } else {
    return getDefaultEnhancers();
  }
};

const reduxStore = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      immutableCheck: false,
      serializableCheck: false,
    }).concat(middlewares),
  // enhancers: createEnhancers,
  devTools: __DEV__,
});

// ✅ Exports
export const store = reduxStore;
export const persistor = persistStore(reduxStore);
export const dispatch = reduxStore?.dispatch;

// ✅ Typed Selector Hook
export type RootState = ReturnType<typeof store.getState>;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
