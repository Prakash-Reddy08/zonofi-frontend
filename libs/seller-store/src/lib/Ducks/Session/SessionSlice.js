import {
  createSlice,
  createAsyncThunk,
  PayloadAction,
  combineReducers,
} from '@reduxjs/toolkit';
import axios from 'axios';
import Config from 'react-native-config';
import {ToastAndroid} from 'react-native';
// import {Analytics} from '../../../Config/bugSnagConfig';
// import VersionNumber from 'react-native-version-number';
// import codePush from 'react-native-code-push';
import {Platform} from 'react-native';
import _forEach from 'lodash/forEach';
import {getEventsFromServer} from '../Events/Operations';

let VersionNumber = {};

let initialState = {};

const sessionSlice = createSlice({
  name: 'session',
  initialState,
  reducers: {
    writeSessionData(state, action) {
      if (action.payload instanceof Array) {
        const tempState = {...state};
        _forEach(action.payload, (item) => {
          const {param, value} = item;
          if (tempState[`${param}`] !== value) {
            tempState[`${param}`] = value;
          }
        });
        return tempState;
      }
      const {param, value} = action.payload;
      const tempState = {...state};

      if (tempState[`${param}`] !== value) {
        tempState[`${param}`] = value;
        return tempState;
      }

      return state;
    },
    // verifyOTPSuccess(state, action) {
    //   console.log('in success');
    //   return (state );
    // },
    // verifyOTPFailed(state, action) {
    //   console.log('in failure');
    // },
    // verifyOTPPending(state, action) {
    //   console.log('in pending');
    // },
  },
  extraReducers: {
    // Add reducers for additional action types here, and handle loading state as needed
    [getEventsFromServer.pending]: (state) => {
      const tempState = {...state};
      const param = 'isEventsFetching';
      const value = true;
      if (tempState[`${param}`] !== value) {
        tempState[`${param}`] = value;
        return tempState;
      }
    },
    [getEventsFromServer.fulfilled]: (state, action) => {
      const tempState = {...state};
      const param = 'isEventsFetching';
      const value = false;
      if (tempState[`${param}`] !== value) {
        tempState[`${param}`] = value;
        return tempState;
      }
    },
  },
});

/*
  Thunks
  */

export const {writeSessionData} = sessionSlice.actions;

export default sessionSlice.reducer;
