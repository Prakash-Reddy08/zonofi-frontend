import { messagesNativeSelectors } from './Adapter';
import { RootState, store } from '../../lib';
import { createSelector } from '@reduxjs/toolkit';
import { Message } from './model';
// import { queueMessagesAdapter } from './QueueMessagesSlice';
// const messagesNativeSelectors = {};
// const store = {};
// const queueMessagesAdapter = {};

export const getAllMessages = () => {
  return messagesNativeSelectors.selectEntities(
    store?.getState().messagesData.messages
  );
};

export const getMessagesByFilteringChannelId = createSelector(
  [
    // Usual first input - extract value from `state`
    (state: RootState) => state.messagesData.messages,
    // Take the second arg, `category`, and forward to the output selector
    (state, channelId) => channelId,
  ],
  // Output selector gets (`items, category)` as args
  (messages, channelId) =>
    messagesNativeSelectors.selectAllByChannelID(messages, channelId)
);

export const getMessagesByChannelID = (channelID: string) => {
  return messagesNativeSelectors.selectAllByChannelID(
    store?.getState().messagesData.messages,
    channelID
  );
};
export const getMessageByMediaId = (mediaID: string) => {
  const response = Object.values(
    store.getState().messagesData.messages.entities
  ).find((x) => {
    //TO-DO
         //@ts-ignore
    return x?.media?.find((y) => y._id === mediaID);
  });
  return response;
};
export const getMessageIdsByChannelID = (channelID: string) => {
  const messages = store.getState().messagesData.messages;
  return messagesNativeSelectors.selectIds(messages, channelID);
};
export const getMessageById = (id: string) => {
  const messages = store.getState().messagesData.messages;

  return messagesNativeSelectors.selectById(messages, id) as Message;
};
export const getMessagesCount = (channelID, messages) => {
  if (!messages) {
    messages = store.getState().messagesData.messages;
  }
  return messagesNativeSelectors.selectTotal(messages, channelID);
};

// /**
//  * QueueMessage Selectors
//  */
// export const queueMessagesSelectors = queueMessagesAdapter.getSelectors(
//   //@ts-ignore
//   (state) => state.queueMessages
// );

// export const queueMessagesNativeSelectors = queueMessagesAdapter.getSelectors();

// export const getAllQueueMessages = (queueMessages) => {
//   if (!queueMessages) {
//     queueMessages = store.getState().messagesData.queueMessages;
//   }
//   return queueMessagesNativeSelectors.selectAll(queueMessages);
// };
// export const getAllQueueMessagesIds = (queueMessages) => {
//   if (!queueMessages) {
//     queueMessages = store.getState().messagesData.queueMessages;
//   }
//   return queueMessagesNativeSelectors.selectIds(queueMessages);
// };
// export const getQueueMessagesById = (id, queueMessages) => {
//   if (!queueMessages) {
//     queueMessages = store.getState().messagesData.queueMessages;
//   }
//   return queueMessagesNativeSelectors.selectById(queueMessages, id);
// };
// export const getQueueMessagesCount = (queueMessages) => {
//   if (!queueMessages) {
//     queueMessages = store.getState().messagesData.queueMessages;
//   }
//   return queueMessagesNativeSelectors.selectTotal(queueMessages);
// };
