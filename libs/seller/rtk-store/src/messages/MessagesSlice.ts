import { createEntityAdapter, createSlice } from '@reduxjs/toolkit';
import { messagesCRUD } from './Adapter';

const initialState = { entities: {}, byChannelID: {} };

export const messagesSlice = createSlice({
  name: 'messages',
  initialState,
  reducers: {
    addMessages(state, action) {
      console.log('in add Channel message start', action.payload);
      const { channelID, messages } = action.payload;
      messagesCRUD.addMany(channelID, messages, state);
      console.log('in add Channel message end', state);
      return state;
    },
    removeMessages(state, action) {
      console.log('in remove Channel Message', action.payload);
      const { channelID, ids } = action.payload;
      messagesCRUD.removeMany(channelID, ids, state);
      console.log('in remove Channel Message end ', state);
      return state;
    },
    updateMessages(state, action) {
      console.log('in update channel Message start 1', action.payload);
      const { channelID, messages } = action.payload;
      messagesCRUD.upsertMany(channelID, messages, state);
      console.log('in update channel Message end 1', state);
      return state;
    },
    upsertMessages(state, action) {
      console.log('in upsert channel Message');
      const { channelID, messages } = action.payload;
      messagesCRUD.upsertMany(channelID, messages, state);
      return state;
    },
    replaceAllMessages(state, action) {
      console.log('in replace all channel Messages');
      const { channelID, messages } = action.payload;
      messagesCRUD.setAll(channelID, messages, state);
      return state;
    },
    updateMessagesWithoutChannelID(state, action) {
      console.log('in update channel Message start 2', action.payload);
      const { messages } = action.payload;
      const channelMessages: any = {};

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
        console.log(
          channelID,
          channelMessages[channelID],
          state,
          'in update channel Message end 2.oo'
        );
        messagesCRUD.upsertMany(channelID, channelMessages[channelID], state);
      }

      console.log('in update channel Message end 2', state);
      return state;
    },
  },
});

// [messagesSlice.actions.addMessages]: (state, action) => {
//   const {messages, userId, isHistory} = action.payload;
//   // console.log('in queue slice', isHistory);
//   if (!isHistory) {
//     let queueMessages = messages.filter(message =>
//       queue.isMessageToBeQueued(message, userId),
//     );
//     // console.log('in queue slice', queueMessages);
//     queueMessagesAdapter.upsertMany(state, queueMessages);
//     setTimeout(() => processMessagesToPubnub(queueMessages), 0);
//   }
//   return state;
// },
// [messagesSlice.actions.updateMessages]: (state, action) => {
//   const {messages, userId} = action.payload;
//   let queueMessages = messages.filter(message =>
//     queue.isMessageToBeQueued(message, userId),
//   );
//   queueMessagesAdapter.upsertMany(state, queueMessages);
//   setTimeout(() => processMessagesToPubnub(queueMessages), 0);
//   return state;
// },
// [messagesSlice.actions.upsertMessages]: (state, action) => {
//   const {messages, userId} = action.payload;
//   let queueMessages = messages.filter(message =>
//     queue.isMessageToBeQueued(message, userId),
//   );
//   queueMessagesAdapter.upsertMany(state, queueMessages);
//   setTimeout(() => processMessagesToPubnub(queueMessages), 0);
//   return state;
// },
// [messagesSlice.actions.replaceAllMessages]: (state, action) => {
//   const {messages, userId} = action.payload;
//   let queueMessages = messages.filter(message =>
//     queue.isMessageToBeQueued(message, userId),
//   );
//   queueMessagesAdapter.upsertMany(state, queueMessages);
//   setTimeout(() => processMessagesToPubnub(queueMessages), 0);
//   return state;
// },
// [messagesSlice.actions.removeMessages]: (state, action) => {
//   const {ids} = action.payload;
//   queueMessagesAdapter.removeMany(state, ids);
//   return state;
// },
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
