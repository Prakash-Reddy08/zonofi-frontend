import { createSlice, createEntityAdapter } from '@reduxjs/toolkit';
import { messagesSlice } from './MessagesSlice';
// import { processMessagesToPubnub } from '@zonofi/seller-helpers';
// //@ts-ignore
// import { queue } from '@zonofi/seller-helpers';

export const queueMessagesAdapter = createEntityAdapter({
  // Keep the "all IDs" array sorted based on book titles
  //@ts-ignore
  selectId: (queueMessage) => queueMessage._id,
  sortComparer: (a, b) =>
    //@ts-ignore
    b.createdAt.toString().localeCompare(a.createdAt.toString()),
});

const queueMessagesSlice = createSlice({
  name: 'queueMessages',
  initialState: queueMessagesAdapter.getInitialState(),
  reducers: {
    addQueueMessage: queueMessagesAdapter.addOne,
    addQueueMessages: queueMessagesAdapter.addMany,
    updateQueueMessage: queueMessagesAdapter.upsertOne,
    updateQueueMessages: queueMessagesAdapter.upsertMany,
    replaceAllQueueMessages: queueMessagesAdapter.setAll,
    removeQueueMessage: queueMessagesAdapter.removeOne,
    removeQueueMessages: queueMessagesAdapter.removeMany,
  },
  extraReducers: {
    //@ts-ignore
    // [messagesSlice.actions.addMessages]: (state, action) => {
    //   const { messages, userId, isHistory } = action.payload;
    //   console.log('in queue slice', isHistory);
    //   if (!isHistory) {
    //     const queueMessages = messages.filter((message) =>
    //       queue.isMessageToBeQueued(message, userId)
    //     );
    //     console.log('in queue slice', queueMessages);
    //     queueMessagesAdapter.upsertMany(state, queueMessages);
    //     setTimeout(() => processMessagesToPubnub(queueMessages), 0);
    //   }
    //   return state;
    // },
    // //@ts-ignore
    // [messagesSlice.actions.updateMessages]: (state, action) => {
    //   const { messages, userId } = action.payload;
    //   const queueMessages = messages.filter((message) =>
    //     queue.isMessageToBeQueued(message, userId)
    //   );
    //   queueMessagesAdapter.upsertMany(state, queueMessages);
    //   setTimeout(() => processMessagesToPubnub(queueMessages), 0);
    //   return state;
    // },
    // //@ts-ignore
    // [messagesSlice.actions.upsertMessages]: (state, action) => {
    //   const { messages, userId } = action.payload;
    //   const queueMessages = messages.filter((message) =>
    //     queue.isMessageToBeQueued(message, userId)
    //   );
    //   queueMessagesAdapter.upsertMany(state, queueMessages);
    //   setTimeout(() => processMessagesToPubnub(queueMessages), 0);
    //   return state;
    // },
    // //@ts-ignore
    // [messagesSlice.actions.replaceAllMessages]: (state, action) => {
    //   const { messages, userId } = action.payload;
    //   const queueMessages = messages.filter((message) =>
    //     queue.isMessageToBeQueued(message, userId)
    //   );
    //   queueMessagesAdapter.upsertMany(state, queueMessages);
    //   setTimeout(() => processMessagesToPubnub(queueMessages), 0);
    //   return state;
    // },
    // //@ts-ignore
    // [messagesSlice.actions.removeMessages]: (state, action) => {
    //   const { ids } = action.payload;
    //   queueMessagesAdapter.removeMany(state, ids);
    //   return state;
    // },
  },
});

export const {
  addQueueMessage,
  addQueueMessages,
  updateQueueMessage,
  updateQueueMessages,
  replaceAllQueueMessages,
  removeQueueMessage,
  removeQueueMessages,
} = queueMessagesSlice.actions;

export default queueMessagesSlice.reducer;
