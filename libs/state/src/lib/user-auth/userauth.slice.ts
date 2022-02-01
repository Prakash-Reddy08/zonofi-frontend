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
import { RootState, UserAuthResponse } from './interface';

export const USERAUTH_FEATURE_KEY = 'userAuth';

/*
 * Update these interfaces according to your requirements.
 */
export interface UserauthEntity {
  id: number;
}

export interface UserauthState extends EntityState<UserAuthResponse> {
  isAuthenticated: boolean;
  error: string;
}

export const userauthAdapter = createEntityAdapter<UserAuthResponse>({
  selectId: (user) => user.id,
});

export const initialUserauthState: UserauthState =
  userauthAdapter.getInitialState({
    isAuthenticated: false,
    error: '',
  });

export const userauthSlice = createSlice({
  name: USERAUTH_FEATURE_KEY,
  initialState: initialUserauthState,
  reducers: {
    add: userauthAdapter.addOne,
    remove: userauthAdapter.removeOne,
    onAuthSuccess(state, action: PayloadAction<UserAuthResponse>) {
      console.log('On Auth',action.payload)
      state.isAuthenticated = true
      userauthAdapter.addOne(state, action.payload);
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      userApi.endpoints.verifyOtp.matchFulfilled,
      (state, action) => {
        console.log(action,state,'itsworking')
        userauthSlice.caseReducers.onAuthSuccess(state,action)
      }
    )
  },
});


export const userauthReducer = userauthSlice.reducer;

export const {
  add,
  remove,
  onAuthSuccess
} = userauthSlice.actions;

const { selectAll, selectEntities } = userauthAdapter.getSelectors();

export const getUserauthState = (rootState: RootState): UserauthState =>
  rootState[USERAUTH_FEATURE_KEY];

export const selectAllUserauth = createSelector(getUserauthState, selectAll);

export const selectUserauthEntities = createSelector(
  getUserauthState,
  selectEntities
);
