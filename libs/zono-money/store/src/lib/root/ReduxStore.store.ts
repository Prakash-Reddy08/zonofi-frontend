import appReducer from './AppReducer';
import { persistReducer, persistStore } from 'redux-persist';
import { configureStore } from '@reduxjs/toolkit';
import { zonoApi } from '../api';
import { userAuthSlice } from '../user-auth';
import { customerInviteSlice } from '../customer-invite/customer-invite.slice';
import { localAppStorage } from './local-storage';
import { TypedUseSelectorHook, useSelector } from 'react-redux';
import { orderDataSlice } from '../order';
import { dateStateSlice } from '../date/date-slice';
import { productSlice } from '../product';
import { paymentSlice } from '../payment/payment-slice';
import { commonDataSlice } from '../common';
import { tourSlice } from '../tour';
import { conversationSlice } from '../conversations';
import { getConfigValue } from '@zonofi/common/functions/get-config-value/get-config-value';

const persistConfig = {
  key: `root-${process.env[getConfigValue('APP_ID')]}`,
  storage: localAppStorage,
  whitelist: [
    'zonoAPI',
    userAuthSlice.name,
    customerInviteSlice.name,
    orderDataSlice.name,
    dateStateSlice.name,
    productSlice.name,
    paymentSlice.name,
    commonDataSlice.name,
    tourSlice.name,
    conversationSlice.name,
  ],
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
    }).concat(zonoApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export const persistor = persistStore(reduxStore);
export const store = reduxStore;
export const dispatch = reduxStore?.dispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
