import {
  MessageEnvelope,
  getWorkspaceTimezone,
  store,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';

export const groupMessagesByDay = (messages: MessageEnvelope[]) => {
  const timeZone = getWorkspaceTimezone(store.getState());

  const groupedMessages = [...messages]
    .sort((a, b) => Number(a.timetoken) - Number(b.timetoken))
    .reverse()
    .reduce((acc: Record<string, MessageEnvelope[]>, message) => {
      const date = new Date(
        Number(message.timetoken) / 10000
      ).toLocaleDateString('en-US', timeZone ? { timeZone } : {});
      const curr = moment(date, 'M/D/YYYY').format('YYYY-MM-DD');
      const dateKey = new Date(curr).getTime() + '0000';
      if (!acc[dateKey]) {
        acc[dateKey] = [];
      }
      acc[dateKey].push(message);
      return acc;
    }, {});

  return groupedMessages;
};
