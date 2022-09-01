import {
  createSlice,
  createEntityAdapter,
  PayloadAction,
} from '@reduxjs/toolkit';
import { UserModel } from './model';
import { onSendOTP } from './UserThunk';
import { AlertMessage } from '../../../Common/Components/AlertMessage';

interface UserState {
  isLoading: boolean;
}

const initialState: UserState = {
  isLoading: false,
};

export const usersAdapter = createEntityAdapter({
  selectId: (user: any) => user.id,
});

const slice = createSlice({
  name: 'users',
  initialState: usersAdapter.getInitialState(initialState),
  reducers: {
    updateUser(state, action: PayloadAction<UserModel>) {
      const userData = action.payload;
      console.log('userData in slice reducer', userData);
      usersAdapter.upsertOne(state, userData);
      console.log('state', state);
      return state;
    },
    // logoutUser(state) {
    //   usersAdapter.removeAll(state);
    // },
    onLoginBehalfSuccess(state, action: PayloadAction<string>) {
      state.isLoading = false;
      usersAdapter.removeAll(state);
      usersAdapter.addOne(state, action.payload);
      return state;
    },
    onVerifyOTPSuccess(state, action: PayloadAction<string>) {
      state.isLoading = false;
      usersAdapter.addOne(state, action.payload);
      return state;
    },
    onVerifyOTPFailed(state, action: PayloadAction<string>) {
      state.isLoading = false;
      console.log('verify otp failed ', state, action);
    },
    // increment(state, action: PayloadAction<number>) {
    // },
  },
  extraReducers: {
    [(onSendOTP.pending as unknown) as string]: (state, action) => {
      state.isLoading = true;
    },
    [(onSendOTP.fulfilled as unknown) as string]: (state, action) => {
      state.isLoading = false;
      console.log('OTP Received', action.payload.data);
    },
    [(onSendOTP.rejected as unknown) as string]: (state, action) => {
      state.isLoading = false;
      AlertMessage('Network failure!', 'onSendOTP rejected');
      console.log('onSendOTP rejected');
    },
    // [(onVerifyOTP.pending as unknown) as string]: (state, action) => {
    //   state.isLoading = true;
    // },
    // [(onVerifyOTP.fulfilled as unknown) as string]: (state, action) => {
    //   state.isLoading = false
    //   usersAdapter.addOne(state, action.payload.data)
    //   console.log('state', state);
    // },
    // [(onVerifyOTP.rejected as unknown) as string]: (state, action) => {
    //   state.isLoading = false
    //   console.log('onVerifyOTP rejected')
    // },
  },
});

export const {
  updateUser,
  // logoutUser,
  onVerifyOTPSuccess,
  onVerifyOTPFailed,
  onLoginBehalfSuccess,
} = slice.actions;
export default slice.reducer;
