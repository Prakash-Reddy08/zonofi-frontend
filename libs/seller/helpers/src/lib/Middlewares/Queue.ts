// import { messagesOperations } from '../Ducks/Messages';
import { processMessagesToPubnub } from '../Pubnub/PubnubService';
import { dispatch, messagesOperations } from '@zonofi/seller-store';

export const isMessageToBeQueued = (msg, userId) => {
  console.log('in checking message for queue', msg);
  const { status, senderID } = msg;
  let doQueueOperation = false;
  console.log('in checking message for queue1', msg);
  const existingQueueMsg =
    //@ts-ignore
    false && messagesOperations.getQueueMessagesById(msg._id);
  console.log('in checking message for queue 2', msg, existingQueueMsg);

  if (senderID !== userId) {
    return false;
  }

  if (status && status === 'toBeSent') {
    doQueueOperation = true;
  }

  if (!doQueueOperation && existingQueueMsg) {
    //@ts-ignore
    if (!status && existingQueueMsg.status === 'toBeSent') {
      doQueueOperation = true;
    }
  }

  if (status && status === 'RCVD' && senderID !== userId) {
    doQueueOperation = true;
  }

  if (!doQueueOperation && existingQueueMsg) {
    if (
      !status &&
      //@ts-ignore
      existingQueueMsg.status === 'RCVD' &&
      //@ts-ignore
      existingQueueMsg.senderID !== existingQueueMsg.userId
    ) {
      doQueueOperation = true;
    }
  }

  console.log('add to Queue', doQueueOperation);
  return doQueueOperation;
};

export const rehydrateQueueMessages = (userId) => {
  console.log('rehydate msgs in', userId);
  //@ts-ignore
  const queueMessages = messagesOperations.getAllQueueMessages();
  console.log('rehydrate msgs', queueMessages);
  const channelMsgs = {};
  queueMessages.map((qMsg) => {
    console.log('rehydrate msgs loop', qMsg);
    //@ts-ignore
    if (!channelMsgs[`${qMsg.channelID}`]) {
      //@ts-ignore
      channelMsgs[`${qMsg.channelID}`] = [qMsg];
    } else {
      //@ts-ignore
      channelMsgs[`${qMsg.channelID}`].push(qMsg);
    }
  });
  console.log('rehydrate msgs in 3', channelMsgs);
  try {
    Object.entries(channelMsgs).forEach(([key, value]) => {
      dispatch(
        messagesOperations.addMessages({
          channelID: key,
          messages: value,
          userId,
          isHistory: true,
        })
      );
    });
  } catch (e) {
    console.log('err in rehydrate', e);
    throw new Error(e);
  }
  return queueMessages;
};

export const start = () => {
  //@ts-ignore
  const msgs = rehydrateQueueMessages();
  processMessagesToPubnub(msgs);
};
