import React from 'react';
import { chatStyles } from '@zonofi/chats-common';
import { colors, displayDateTime, MessageEnvelope } from '@zonofi/common';
import { WhatsappChatItem } from './components';
import './whatsapp-chat-simulator.scss';

interface WhatsappChatSimulatorProps {
  chatContainerRef: React.MutableRefObject<HTMLDivElement | null>;
  groupedMessages: any[];
}

export const WhatsappChatSimulator: React.FC<WhatsappChatSimulatorProps> = ({
  chatContainerRef,
  groupedMessages,
}) => {
  return (
    <div className="whatsapp-chat-simulator" ref={chatContainerRef}>
      {groupedMessages.map((item: MessageEnvelope) => {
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
          return <WhatsappChatItem envelope={item} />;
        }
      })}
    </div>
  );
};
