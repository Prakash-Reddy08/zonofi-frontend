import { createSlice, createEntityAdapter } from '@reduxjs/toolkit';
import { messagesSlice } from './MessagesSlice';
import { processMessagesToPubnub } from '@zonofi/seller-helpers';
//@ts-ignore
import { queue } from '@zonofi/seller-helpers';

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
