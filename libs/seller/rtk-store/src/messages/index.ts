import { default as messagesData } from './MessagesSlice';
// import { default as queueMessagesData } from './QueueMessagesSlice';
import { combineReducers } from '@reduxjs/toolkit';
export * as messagesOperations from './Operations';
export * from './Selectors';
export * from './model';
export * from './MessagesThunk';

export const messagesReducer = combineReducers({
  messages: messagesData,
  // queueMessages: queueMessagesData,
});
