import { default as messagesData } from './slice';
import { combineReducers } from '@reduxjs/toolkit';
export {
  addMessages,
  removeMessages,
  updateMessages,
  updateMessagesWithoutChannelID,
  upsertMessages,
  replaceAllMessages,
} from './slice';

export * from './Selectors';
export * from './model';

export const messagesReducer = combineReducers({
  messages: messagesData,
  // queueMessages: queueMessagesData,
});
