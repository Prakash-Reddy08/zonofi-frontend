import { default as messagesData } from './MessagesSlice';
// import { default as queueMessagesData } from './QueueMessagesSlice';
import { combineReducers } from '@reduxjs/toolkit';
export {
  addMessages,
  removeMessages,
  updateMessages,
  updateMessagesWithoutChannelID,
  upsertMessages,
  replaceAllMessages,
} from './MessagesSlice';

export {
  removeChannelMessages,
  addChannelMessages,
  deleteChannelMessagesFromUI,
  resetMessageCount,
} from './MessagesThunk';

export * from './Selectors';
export * from './model';

export const messagesReducer = combineReducers({
  messages: messagesData,
  // queueMessages: queueMessagesData,
});
