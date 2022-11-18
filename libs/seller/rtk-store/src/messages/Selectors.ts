import { messagesNativeSelectors } from './Adapter';
import { store } from '../root';
// import { queueMessagesAdapter } from './QueueMessagesSlice';
// const messagesNativeSelectors = {};
// const store = {};
// const queueMessagesAdapter = {};

export const getAllMessages = () => {
  return messagesNativeSelectors.selectEntities(
    store?.getState().messagesData.messages
  );
};

export const getMessagesByChannelID = (channelID: string) => {
  return messagesNativeSelectors.selectAllByChannelID(
    store?.getState(),
    channelID
  );
};
export const getMessageIdsByChannelID = (channelID, messages) => {
  if (!messages) {
    messages = store.getState().messagesData.messages;
  }
  return messagesNativeSelectors.selectIds(messages, channelID);
};
export const getMessageById = (id, messages) => {
  if (!messages) {
    messages = store.getState().messagesData.messages;
  }
  return messagesNativeSelectors.selectById(messages, id);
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
