import React from 'react';
import { chatStyles } from '@zonofi/chats-common';
import { colors, displayDateTime, MessageEnvelope } from '@zonofi/common';
import { WhatsappChatItem } from './components';
import './whatsapp-chat-simulator.scss';
import { MenuItem } from '../../common/interface';

interface WhatsappChatSimulatorProps {
  changeToZonoMoneySimulator: (url: string) => void;
  chatContainerRef: React.MutableRefObject<HTMLDivElement | null>;
  groupedMessages: any[];
  publishQuickReply: (contextId: string, text: string) => void;
  onMenuClick: (val: MenuItem[], msgId: string) => void;
}

export const WhatsappChatSimulator: React.FC<WhatsappChatSimulatorProps> = ({
  changeToZonoMoneySimulator,
  chatContainerRef,
  groupedMessages,
  publishQuickReply,
  onMenuClick,
}) => {
  return (
    <div className="whatsapp-chat-simulator" ref={chatContainerRef}>
      {groupedMessages.map((item: MessageEnvelope) => {
        if (typeof item === 'string') {
          return (
            <div
              className="dateSeparator comms-font-size-regular tertiary-font-semibold"
              style={{
                ...chatStyles.fontSemiBold12Secondary,
                borderColor: colors.gainsboro,
              }}
            >
              {displayDateTime(item, 'date')}
            </div>
          );
        } else {
          return (
            <WhatsappChatItem
              changeToZonoMoneySimulator={changeToZonoMoneySimulator}
              envelope={item}
              publishQuickReply={publishQuickReply}
              onMenuClick={onMenuClick}
            />
          );
        }
      })}
    </div>
  );
};
