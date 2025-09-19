import { groupMessagesByDay } from '@zonofi/simulator-chats-common/functions/group-messages-by-day';
import { MessageEnvelope } from '@zonofi/simulator-common/schema/message/inferface';
import { MessageType } from '@zonofi/simulator-common/schema/message/enum';
import { isEmpty } from 'lodash';

export const processGroupedMessages = (messages: MessageEnvelope[]) => {
  const gMsgs = groupMessagesByDay(messages);
  return Object.entries(gMsgs)
    .filter(([_, msgList]) =>
      (msgList as MessageEnvelope[]).some(({ actions }) =>
        isEmpty(Object.keys(actions?.['deleted'] || {}))
      )
    )
    .reduce((acc: (string | MessageEnvelope)[], [k, v]) => {
      const filteredMessages = (v as MessageEnvelope[]).filter(
        (item) => item.message.type !== MessageType.CHANNEL_UPDATE
      );
      if (filteredMessages.length > 0) {
        acc.push(...filteredMessages, k);
      }
      return acc;
    }, []);
};
