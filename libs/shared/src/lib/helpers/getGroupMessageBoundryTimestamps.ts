import {
  GetWaGroupMessagesResponse,
  GroupMessageTimestampsProps,
} from '@zonofi/seller-rtk-store';

export const getGroupMessageBoundryTimestamps = (
  messages: GetWaGroupMessagesResponse['messages']
): GroupMessageTimestampsProps => {
  if (!messages.length) {
    return {
      topMessageTimestamp: '',
      bottomMessageTimestamp: '',
    };
  }

  const timestamps = messages.map((message) => message.timestamp);
  const lowestTimestamp = Math.min(...timestamps).toString();
  const highestTimestamp = Math.max(...timestamps).toString();

  return {
    topMessageTimestamp: lowestTimestamp,
    bottomMessageTimestamp: highestTimestamp,
  };
};
