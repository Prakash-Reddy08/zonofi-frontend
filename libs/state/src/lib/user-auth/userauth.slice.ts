import {
  createAsyncThunk,
  createEntityAdapter,
  createSelector,
  createSlice,
  EntityState,
  PayloadAction,
} from '@reduxjs/toolkit';
import { RootStateOrAny, useSelector } from 'react-redux';
import { userApi } from '.';
import { zonoApi } from '../api';
import { appConfigureStore } from '../store/ReduxStore.store';
import { RootState, UserAuthResponse } from './interface';

export const USERAUTH_FEATURE_KEY = 'userAuth';

/*
 * Update these interfaces according to your requirements.
 */
export interface UserauthEntity {
  id: number;
}

export interface UserauthState extends EntityState<UserAuthResponse> {
  loadingStatus: 'not loaded' | 'loading' | 'loaded' | 'error';
  error: string;
}

export const userauthAdapter = createEntityAdapter<UserAuthResponse>({
  selectId: (user) => user.id,
});

/**
 * Export an effect using createAsyncThunk from
 * the Redux Toolkit: https://redux-toolkit.js.org/api/createAsyncThunk
 *
 * e.g.
 * ```
 * import React, { useEffect } from 'react';
 * import { useDispatch } from 'react-redux';
 *
 * // ...
 *
 * const dispatch = useDispatch();
 * useEffect(() => {
 *   dispatch(fetchUserauth())
 * }, [dispatch]);
 * ```
 */
// export const fetchUserauth = createAsyncThunk(
//   'userauth/fetchStatus',
//   async (_, thunkAPI) => {
//     /**
//      * Replace this with your custom fetch call.
//      * For example, `return myApi.getUserauths()`;
//      * Right now we just return an empty array.
//      */
//     return Promise.resolve([]);
//   }
// );

export const initialUserauthState: UserauthState =
  userauthAdapter.getInitialState({
    loadingStatus: 'not loaded',
    error: '',
  });
// const {reduxStore } = useConfigureStore({})

export const userauthSlice = createSlice({
  name: USERAUTH_FEATURE_KEY,
  initialState: initialUserauthState,
  reducers: {
    add: userauthAdapter.addOne,
    remove: userauthAdapter.removeOne,
    onAuthSuccess(state, action: PayloadAction<UserAuthResponse>) {
      state.loadingStatus = 'loaded';
      console.log('On Auth',action.payload)
      userauthAdapter.addOne(state, action.payload);
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      userApi.endpoints.verifyOtp.matchFulfilled,
      (state, { payload }) => {
        console.log(payload,state,'itsworking')
        userauthSlice.caseReducers.onAuthSuccess(state,payload)
      }
    )
  },
});

/*
 * Export reducer for store configuration.
 */
export const userauthReducer = userauthSlice.reducer;

/*
 * Export action creators to be dispatched. For use with the `useDispatch` hook.
 *
 * e.g.
 * ```
 * import React, { useEffect } from 'react';
 * import { useDispatch } from 'react-redux';
 *
 * // ...
 *
 * const dispatch = useDispatch();
 * useEffect(() => {
 *   dispatch(userauthActions.add({ id: 1 }))
 * }, [dispatch]);
 * ```
 *
 * See: https://react-redux.js.org/next/api/hooks#usedispatch
 */
export const {
  add,
  remove,
  onAuthSuccess
} = userauthSlice.actions;

/*
 * Export selectors to query state. For use with the `useSelector` hook.
 *
 * e.g.
 * ```
 * import { useSelector } from 'react-redux';
 *
 * // ...
 *
 * const entities = useSelector(selectAllUserauth);
 * ```
 *
 * See: https://react-redux.js.org/next/api/hooks#useselector
 */
const { selectAll, selectEntities } = userauthAdapter.getSelectors();

export const getUserauthState = (rootState: RootState): UserauthState =>
  rootState[USERAUTH_FEATURE_KEY];

export const selectAllUserauth = createSelector(getUserauthState, selectAll);

export const selectUserauthEntities = createSelector(
  getUserauthState,
  selectEntities
);
