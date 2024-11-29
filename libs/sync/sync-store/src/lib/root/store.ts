import { configureStore } from '@reduxjs/toolkit';
import { persistStore } from 'redux-persist';
import { Api } from '../api/root-api';
import appReducer from './appReducer';
import { TypedUseSelectorHook, useSelector } from 'react-redux';

const rootReducer = (state: any, action: any) => {
  if (action.type === 'userAuth/logOut') {
    return appReducer(undefined, action);
  }
  return appReducer(state, action);
};

const middlewares = [Api.middleware];

const reduxStore = configureStore({
  reducer: rootReducer,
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
