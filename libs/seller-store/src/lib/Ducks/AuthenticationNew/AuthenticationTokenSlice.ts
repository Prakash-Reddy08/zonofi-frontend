import { createSlice } from '@reduxjs/toolkit';
import _forEach from 'lodash/forEach';
import { getEventsFromServer } from '../Events/Operations';

let initialState = {};

const AuthenticationTokenSlice = createSlice({
  name: 'authenticationToken',
  initialState,
  reducers: {
    writeAuthenticationTokenData(state, action) {
      if (action.payload instanceof Array) {
        const tempState = { ...state };
        _forEach(action.payload, (item) => {
          const { param, value } = item;
          if (tempState[`${param}`] !== value) {
            tempState[`${param}`] = value;
          }
        });
        return tempState;
      }
      const { param, value } = action.payload;
      const tempState = { ...state };

      if (tempState[`${param}`] !== value) {
        tempState[`${param}`] = value;
        return tempState;
      }

      return state;
    },
  },
  extraReducers: {
    // Add reducers for additional action types here, and handle loading state as needed
    //@ts-ignore
    [getEventsFromServer.pending]: (state) => {
      const tempState = { ...state };
      const param = 'isEventsFetching';
      const value = true;
      if (tempState[`${param}`] !== value) {
        tempState[`${param}`] = value;
        return tempState;
      }
    },
    //@ts-ignore
    [getEventsFromServer.fulfilled]: (state, action) => {
      const tempState = { ...state };
      const param = 'isEventsFetching';
      const value = false;
      if (tempState[`${param}`] !== value) {
        tempState[`${param}`] = value;
        return tempState;
      }
    },
  },
});

export const { writeAuthenticationTokenData } =
  AuthenticationTokenSlice.actions;

export default AuthenticationTokenSlice.reducer;
