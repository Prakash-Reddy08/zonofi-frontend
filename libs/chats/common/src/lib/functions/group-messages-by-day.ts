import { MessageEnvelope } from '@zonofi/common';
import { getWorkspaceTimezone, store } from '@zonofi/seller-rtk-store';
import moment from 'moment';

export const groupMessagesByDay = (messages: MessageEnvelope[]) => {
  const timeZone = getWorkspaceTimezone(store.getState());

  const groupedMessages = [...messages]
    .sort((a, b) => Number(a.timetoken) - Number(b.timetoken))
    .reduce((acc: Record<string, any[]>, message) => {
      const date = new Date(
        Number(message.displayTimetoken) / 10000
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
