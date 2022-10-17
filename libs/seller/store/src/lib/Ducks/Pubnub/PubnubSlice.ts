import { createSlice, PayloadAction } from '@reduxjs/toolkit';

let initialState = { connected: false, connecting: false };

const pubnubSlice = createSlice({
  name: 'pubnub',
  initialState,
  reducers: {
    // registerFCM(state, action) {
    //   return (state = {
    //     connected: true,
    //     connecting: false,
    //     fcmregistered: true,
    //   });
    // },
    pubnubConnecting(state, action) {
      console.log('pubnub connecting');
      return (state = { connected: false, connecting: true });
    },
    pubnubConnected(state, action) {
      console.log('pubnub connected');
      return (state = { connected: true, connecting: false });
    },
    pubnubDisconnected(state, action) {
      console.log('pubnub disconnected');
      return (state = { connected: false, connecting: false });
    },
  },
});

export const { pubnubConnecting, pubnubConnected, pubnubDisconnected } =
  pubnubSlice.actions;

export default pubnubSlice.reducer;
