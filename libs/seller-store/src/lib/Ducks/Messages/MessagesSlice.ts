import {
  createSlice,
  createAsyncThunk,
  PayloadAction,
  combineReducers,
} from '@reduxjs/toolkit';
import {MessagePayload} from './Types';
// import {Analytics} from '../../../Config/bugSnagConfig';
import {messagesCRUD} from './Adapter';
// import {store} from '../../../App';

let initialState = {entities: {}, byChannelID: {}};

export const messagesSlice = createSlice({
  name: 'messages',
  initialState,
  reducers: {
    addMessages(state, action) {
      console.log('in add Channel message start', action.payload);
      const {channelID, messages} = action.payload;
      messagesCRUD.addMany(channelID, messages, state);
      console.log('in add Channel message end', state);
      return state;
    },
    removeMessages(state, action) {
      console.log('in remove Channel Message', action.payload);
      const {channelID, ids} = action.payload;
      messagesCRUD.removeMany(channelID, ids, state);
      console.log('in remove Channel Message end', state);
      return state;
    },
    updateMessages(state, action) {
      console.log('in update channel Message start', action.payload);
      const {channelID, messages} = action.payload;
      messagesCRUD.upsertMany(channelID, messages, state);
      console.log('in update channel Message end', state);
      return state;
    },
    upsertMessages(state, action) {
      console.log('in upsert channel Message');
      const {channelID, messages} = action.payload;
      messagesCRUD.upsertMany(channelID, messages, state);
      return state;
    },
    replaceAllMessages(state, action) {
      console.log('in replace all channel Messages');
      const {channelID, messages} = action.payload;
      messagesCRUD.setAll(channelID, messages, state);
      return state;
    },
    updateMessagesWithoutChannelID(state, action) {
      console.log('in update channel Message start', action.payload);
      const {messages} = action.payload;
      let channelMessages = {};

      for (
        let messageIndex = 0;
        messageIndex < messages.length;
        messageIndex++
      ) {
        const msg = messages[messageIndex];
        if (channelMessages[msg.channelID]) {
          console.log('11', channelMessages[msg.channelID]);
          channelMessages[msg.channelID].push(msg);
        } else {
          console.log('112', channelMessages[msg.channelID]);
          channelMessages[`${msg.channelID}`] = [msg];
        }
      }

      for (const channelID in channelMessages) {
        messagesCRUD.upsertMany(channelID, channelMessages[channelID], state);
      }

      console.log('in update channel Message end', state);
      return state;
    },
  },
});

/*
  Thunks
  */

export const {
  addMessages,
  removeMessages,
  updateMessages,
  upsertMessages,
  replaceAllMessages,
  updateMessagesWithoutChannelID,
} = messagesSlice.actions;

export default messagesSlice.reducer;
