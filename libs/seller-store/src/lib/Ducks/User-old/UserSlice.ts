import {
  createSlice,
  createAsyncThunk,
  PayloadAction,
  combineReducers,
  createEntityAdapter,
} from '@reduxjs/toolkit';
import {UserPayload} from './Types';
import axios from 'axios';
import Config from 'react-native-config';
// import {
//   sendFcmToServer,
//   sendLoginInfoToServer,
//   writeSessionData,
// } from '../Session/Operations';
import {ToastAndroid} from 'react-native';
// import { Api } from '../../State/Middlewares';;;
// import {Analytics} from '../../../Config/bugSnagConfig';

// export const verifyOTP = createAsyncThunk(
//   'user/verifyOTP',
//   async (payload, thunkAPI) => {
//     console.log('in verifyOTP thunk', payload);
//     const response = await axios.post(
//       `${Config.API_ENDPOINT}/users/verifyotp`,
//       {
//         mobile: payload.mobile,
//         otp: payload.otp,
//         appID: Config.APP_ID,
//       },
//     );
//     return response.data;
//   },
// );

// console.log('verigyOTP', verifyOTP);

// interface CurrentDisplay {
//   displayType: 'issues' | 'comments'
//   issueId: number | null
// }

// interface CurrentDisplayPayload {
//   displayType: 'issues' | 'comments'
//   issueId?: number
// }

// interface CurrentRepo {
//   org: string
//   repo: string
// }

// type CurrentDisplayState = {
//   page: number
// } & CurrentDisplay &
//   CurrentRepo

// let initialState: CurrentDisplayState = {
//   org: 'rails',
//   repo: 'rails',
//   page: 1,
//   displayType: 'issues',
//   issueId: null
// }

export const usersAdapter = createEntityAdapter({
  // Keep the "all IDs" array sorted based on book titles
  selectId: (user: any) => user._id,
});

const userSlice = createSlice({
  name: 'user',
  initialState: usersAdapter.getInitialState(),
  reducers: {
    // displayRepo(state, action: PayloadAction<CurrentRepo>) {
    //   const { org, repo } = action.payload
    //   state.org = org
    //   state.repo = repo
    // },
    // setCurrentPage(state, action: PayloadAction<number>) {
    //   state.page = action.payload
    // },
    // setCurrentDisplayType(state, action: PayloadAction<CurrentDisplayPayload>) {
    //   const { displayType, issueId = null } = action.payload
    //   state.displayType = displayType
    //   state.issueId = issueId
    // },
    createUser(state, action: PayloadAction<UserPayload>) {
      const userData = action.payload;
      console.log('userData in slice reducer', userData);
      usersAdapter.addOne(state, userData);
      return state;
    },
    updateUser(state, action: PayloadAction<UserPayload>) {
      const userData = action.payload;
      console.log('userData896986 in slice reducer', userData);
      console.log('stateyteyey', state);
      usersAdapter.upsertOne(state, userData);
      return state;
    },
    verifyOTPSuccess(state, action: PayloadAction<UserPayload>) {
     
      // console.log('userObj', userObj);
      // usersAdapter.addOne(state, userObj);
      // userAdapter.addOne(state, {_id: data.user._id, mobile: data.user.mobile});
      return state;
    },
    verifyOTPFailed(state, action: PayloadAction<string>) {
      console.log('in failure');
    },
    verifyOTPPending(state, action: PayloadAction<string>) {
      console.log('in pending');
    },
  },
  extraReducers: {
    // Add reducers for additional action types here, and handle loading state as needed
    // [groupsSlice.actions.getGroupsSuccess]: (state, action) => {
    //   console.log('in success', state);
    //   let userObj = {
    //     _id: state.ids[0],
    //     isGroupSyncDone: true,
    //   };
    //   usersAdapter.upsertOne(state, userObj);
    //   return state;
    // },
    // [verifyOTP.pending]: (state, action) => {
    //   console.log('in pending');
    // },
    // [verifyOTP.rejected]: (state, action) => {
    //   console.log('in failure');
    // },
  },
});

/*
Thunks
*/

export const verifyOTP = (payload) => async (dispatch) => {
  try {
    const repoDetails = await getOTP(payload);
  } catch (err) {
    dispatch(verifyOTPFailed(err.toString()));
    payload.stopVerifyOTP();
    console.log(err);
    ToastAndroid.showWithGravityAndOffset(
      'Error verifying OTP.Please try again',
      ToastAndroid.LONG,
      ToastAndroid.BOTTOM,
      0,
      150,
    );
  }
};

const getOTP = async (payload) => {
  const {data} = await axios.post(`${Config.API_ENDPOINT}/users/verifyotp`, {
    mobile: payload.mobile,
    otp: payload.otp,
    appID: Config.APP_ID,
    businessType: Config.BUSINESS_TYPE,
  });
  return data;
};

export const {
  createUser,
  updateUser,
  verifyOTPSuccess,
  verifyOTPFailed,
  verifyOTPPending,
} = userSlice.actions;

export default userSlice.reducer;
