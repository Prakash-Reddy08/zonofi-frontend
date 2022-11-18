import { default as messagesData } from './MessagesSlice';
// import { default as queueMessagesData } from './QueueMessagesSlice';
import { combineReducers } from '@reduxjs/toolkit';
export * as messagesOperations from './Operations';
export * from './Selectors';

export const messagesReducer = combineReducers({
  messages: messagesData,
  // queueMessages: queueMessagesData,
});
