import { configureStore as configure } from '@reduxjs/toolkit';
import { default as appReducer } from '../Ducks/rootReducer';
import thunk from 'redux-thunk';
import { persistStore, persistReducer } from 'redux-persist';
import { Platform } from 'react-native';
import { envConfig } from '@zonofi/seller-helpers';
import { localStorage } from '@zonofi/seller-helpers';
import { mediaTransform } from '../ReduxPersistTransforms';
import { Api } from '@zonofi/seller-rtk-store';

let dispatch;
let getState;
let store;
let persistor;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export function configureStore(initialState) {
  // const rootReducer = combineReducers(reducers);
  console.log('Platform', Platform);
  const pStorage = localStorage;
  const persistConfig = {
    key: 'root',
    storage: pStorage,
    transforms: [mediaTransform],
    whitelist: [
      'usersData',
      'workspacesData',
      'invitesData',
      'channelsData',
      'linkedWorkspacesData',
      'mediaData',
      'onBoardingData',
      'threadsData',
      'hierarchyData',
      'customersData',
      'UserPreferences',
    ],
    // whitelist: ['usersData', 'groupsData', 'contactsData'],
    blacklist: ['messagesData'],
    // stateReconciler: autoMergeLevel2, // see "Merge Process" section for details.
  };

  const rootReducer = (state, action) => {
    console.log('rootReducer', action);
    if (action.type === 'logout' || action.type === 'onboarding') {
      return appReducer(undefined, action);
    }
    return appReducer(state, action);
  };
  const pReducer = persistReducer(persistConfig, rootReducer);

  store = configure({
    reducer: pReducer,
    middleware: [thunk, Api.middleware],
    devTools: envConfig.getConfigValue('ENV') !== 'production',
    preloadedState: initialState,
  });

  dispatch = store.dispatch;
  getState = store.getState();
  persistor = persistStore(store);
  return { store, persistor, dispatch };
}
