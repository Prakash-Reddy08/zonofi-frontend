import { GetWaGroupMessagesResponse } from '../waha/model';
import { GroupMessageTimestampsProps } from '../message/model';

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
