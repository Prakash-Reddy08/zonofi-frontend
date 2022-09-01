import {
  createSlice,
  createAsyncThunk,
  PayloadAction,
  combineReducers,
  createEntityAdapter,
} from '@reduxjs/toolkit';
// import {Analytics} from '../../../Config/bugSnagConfig';
// import {store} from '../../../App';
// import {sendMessages} from '../../../Pubnub/PubnubService';
import { messagesSlice } from './MessagesSlice';
import { processMessagesToPubnub } from '../../../Pubnub/PubnubService';
import { queue } from '../../Middlewares';

export const queueMessagesAdapter = createEntityAdapter({
  // Keep the "all IDs" array sorted based on book titles
  selectId: (queueMessage) => queueMessage._id,
  sortComparer: (a, b) =>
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
    [messagesSlice.actions.addMessages]: (state, action) => {
      const { messages, userId, isHistory } = action.payload;
      console.log('in queue slice', isHistory);
      if (!isHistory) {
        let queueMessages = messages.filter((message) =>
          queue.isMessageToBeQueued(message, userId)
        );
        console.log('in queue slice', queueMessages);
        queueMessagesAdapter.upsertMany(state, queueMessages);
        setTimeout(() => processMessagesToPubnub(queueMessages), 0);
      }
      return state;
    },
    [messagesSlice.actions.updateMessages]: (state, action) => {
      const { messages, userId } = action.payload;
      let queueMessages = messages.filter((message) =>
        queue.isMessageToBeQueued(message, userId)
      );
      queueMessagesAdapter.upsertMany(state, queueMessages);
      setTimeout(() => processMessagesToPubnub(queueMessages), 0);
      return state;
    },
    [messagesSlice.actions.upsertMessages]: (state, action) => {
      const { messages, userId } = action.payload;
      let queueMessages = messages.filter((message) =>
        queue.isMessageToBeQueued(message, userId)
      );
      queueMessagesAdapter.upsertMany(state, queueMessages);
      setTimeout(() => processMessagesToPubnub(queueMessages), 0);
      return state;
    },
    [messagesSlice.actions.replaceAllMessages]: (state, action) => {
      const { messages, userId } = action.payload;
      let queueMessages = messages.filter((message) =>
        queue.isMessageToBeQueued(message, userId)
      );
      queueMessagesAdapter.upsertMany(state, queueMessages);
      setTimeout(() => processMessagesToPubnub(queueMessages), 0);
      return state;
    },
    [messagesSlice.actions.removeMessages]: (state, action) => {
      const { ids } = action.payload;
      queueMessagesAdapter.removeMany(state, ids);
      return state;
    },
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
