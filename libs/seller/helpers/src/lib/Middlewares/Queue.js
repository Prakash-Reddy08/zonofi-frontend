// import { messagesOperations } from '../Ducks/Messages';
import { processMessagesToPubnub } from '../../lib';

// removed seller store

// import { dispatch, messagesOperations } from '@zonofi/seller-store';

export const isMessageToBeQueued = (msg, userId) => {
  console.log('in checking message for queue', msg);
  const { status, senderID } = msg;
  let doQueueOperation = false;
  console.log('in checking message for queue1', msg);
  // const existingQueueMsg =
  //   false && messagesOperations.getQueueMessagesById(msg._id);
  // console.log('in checking message for queue 2', msg, existingQueueMsg);

  if (senderID !== userId) {
    return false;
  }

  if (status && status === 'toBeSent') {
    doQueueOperation = true;
  }

  // if (!doQueueOperation && existingQueueMsg) {
  //   if (!status && existingQueueMsg.status === 'toBeSent') {
  //     doQueueOperation = true;
  //   }
  // }

  if (status && status === 'RCVD' && senderID !== userId) {
    doQueueOperation = true;
  }

  // if (!doQueueOperation && existingQueueMsg) {
  //   if (
  //     !status &&
  //     existingQueueMsg.status === 'RCVD' &&
  //     existingQueueMsg.senderID !== existingQueueMsg.userId
  //   ) {
  //     doQueueOperation = true;
  //   }
  // }

  console.log('add to Queue', doQueueOperation);
  return doQueueOperation;
};

export const rehydrateQueueMessages = (userId) => {
  console.log('rehydate msgs in', userId);
  // const queueMessages = messagesOperations.getAllQueueMessages();
  // console.log('rehydrate msgs', queueMessages);
  // const channelMsgs = {};
  // queueMessages.map((qMsg) => {
  //   console.log('rehydrate msgs loop', qMsg);

  //   if (!channelMsgs[`${qMsg.channelID}`]) {
  //     channelMsgs[`${qMsg.channelID}`] = [qMsg];
  //   } else {
  //     channelMsgs[`${qMsg.channelID}`].push(qMsg);
  //   }
  // });
  // console.log('rehydrate msgs in 3', channelMsgs);
  try {
    // Object.entries(channelMsgs).forEach(([key, value]) => {
    //   dispatch(
    //     messagesOperations.addMessages({
    //       channelID: key,
    //       messages: value,
    //       userId,
    //       isHistory: true,
    //     })
    //   );
    // });
  } catch (e) {
    console.log('err in rehydrate', e);
    throw new Error(e);
  }
  // return queueMessages;
};

export const start = () => {
  const msgs = rehydrateQueueMessages();
  processMessagesToPubnub(msgs);
};
