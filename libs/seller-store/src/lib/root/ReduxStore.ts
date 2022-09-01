import { configureStore as configure } from '@reduxjs/toolkit';
import { default as appReducer } from '../Ducks/rootReducer';
import thunk from 'redux-thunk';
// import {apiService, api} from './middlewares';
import { persistStore, persistReducer } from 'redux-persist';
import { Platform } from 'react-native';
import { envConfig } from '@zonofi/seller-helpers';
import localStorage from '../Common/Utils/LocalStorage';
import { mediaTransform } from '../ReduxPersistTransforms';

export let dispatch;
export let getState;
export let store;
export let persistor;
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
      'authenticationTokenData',
      'threadsData',
      'customersData',
      'hierarchyData',
      'userPreferencesData'
    ],
    // whitelist: ['usersData', 'groupsData', 'contactsData'],
    blacklist: ['messagesData']
    // stateReconciler: autoMergeLevel2, // see "Merge Process" section for details.
  };

  const rootReducer = (state, action) => {
    console.log('rootReducer', action);
    if (action.type === 'logout' || action.type === 'onboarding') {
      state = undefined;
    }

    return appReducer(state, action);
  };
  const pReducer = persistReducer(persistConfig, rootReducer);

  store = configure({
    reducer: pReducer,
    middleware: [thunk],
    devTools: envConfig.getConfigValue('ENV') !== 'production',
    preloadedState: initialState
  });

  dispatch = store.dispatch;
  getState = store.getState();
  persistor = persistStore(store);
  return { store, persistor, dispatch };
}
