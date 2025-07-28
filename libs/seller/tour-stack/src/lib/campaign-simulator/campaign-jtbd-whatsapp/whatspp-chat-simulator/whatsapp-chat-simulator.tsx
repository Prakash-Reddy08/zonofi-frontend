import React, { useCallback } from 'react';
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
  const scrollToItem = useCallback(
    (key: string) => {
      // Check if the message exists in allMessages
      if (
        !groupedMessages.some(
          (msg) => typeof msg === 'object' && msg?.message?._id === key
        )
      ) {
        console.warn('Message not found in allMessages, skipping scroll');
        return;
      }

      const ref = chatContainerRef;
      const item = ref?.current?.querySelector(
        `[data-key="${key}"]`
      ) as HTMLElement | null;

      if (item && ref?.current) {
        const parent = ref.current;

        // New behavior: Scroll item to center
        const parentHeight = parent.clientHeight;
        const itemTop = item.offsetTop;
        const itemHeight = item.clientHeight;

        const scrollPosition = itemTop - parentHeight / 2 + itemHeight / 2;
        parent.scrollTo({
          top: scrollPosition,
          behavior: 'smooth',
        });
        // Original behavior: Just bring item into view
        item.scrollIntoView({ behavior: 'smooth' });
      } else {
        console.warn('Message element not found in DOM, skipping scroll');
      }
    },
    [groupedMessages]
  );

  return (
    <div className="whatsapp-chat-simulator" ref={chatContainerRef}>
      {groupedMessages.map((item: MessageEnvelope, index) => {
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
              key={index}
              onMenuClick={onMenuClick}
              publishQuickReply={publishQuickReply}
              scrollToItem={scrollToItem}
            />
          );
        }
      })}
    </div>
  );
};
