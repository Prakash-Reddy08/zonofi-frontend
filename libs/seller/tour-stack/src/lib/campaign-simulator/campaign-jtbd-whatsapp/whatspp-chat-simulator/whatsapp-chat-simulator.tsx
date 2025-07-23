import React from 'react';
import { useWhatsappChatSimulator } from './hooks/use-whatsapp-chat-simulator';
import { chatStyles } from '@zonofi/chats-common';
import { colors, displayDateTime } from '@zonofi/common';
import { WhatsappChatItem } from './components';
import './whatsapp-chat-simulator.scss';

export const WhatsappChatSimulator: React.FC = () => {
  const { groupedMessages } = useWhatsappChatSimulator();

  return (
    <div className="whatsapp-chat-simulator">
      {groupedMessages.map((item) => {
        if (typeof item === 'string') {
          return (
            <div
              className="dateSeparator comms-font-size-regular"
              style={{
                ...chatStyles.fontSemiBold12Secondary,
                borderColor: colors.gainsboro,
              }}
            >
              {displayDateTime(item, 'date')}
            </div>
          );
        } else {
          //return Custom MessageItem component
          return <WhatsappChatItem envelope={item} />;
        }
      })}
    </div>
  );
};
