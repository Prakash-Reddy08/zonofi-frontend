import React from 'react';
import { chatStyles } from '@zonofi/simulator-chats-common/styles';
import { WidgetMessageEnvelope } from '@zonofi/simulator-common/schema/message/inferface';
import { displayDateTime } from '@zonofi/simulator-common/functions/datetime-operations';
import { colors } from '@zonofi/simulator-common/theme/colors';
import { WhatsappChatItem } from './components';
import './whatsapp-chat-simulator.scss';
import {
  getShowTypingIndicator,
  useAppSelector,
} from '@zonofi/simulator-store';
import { useWidgetContext } from '../../hooks/widget-context-provider';

export const WhatsappChatSimulator: React.FC = () => {
  const { groupedMessages, chatContainerRef } = useWidgetContext();
  const isTyping = useAppSelector(getShowTypingIndicator);

  const typingIndicatorBubble = () => {
    return (
      <div
        className={`whatsapp-chat-item flexColumnAlStart sender tertiary-font-regular`}
        data-key={''}
      >
        <div
          className={`message-template tertiary-font-regular whatsapp-chat-item-body ${'sender-chat-item'}`}
        >
          <div className="bouncing-loader">
            <div></div>
            <div></div>
            <div></div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="whatsapp-chat-simulator" ref={chatContainerRef}>
      {isTyping && typingIndicatorBubble()}
      {groupedMessages.map((envelope: WidgetMessageEnvelope, index) => {
        if (typeof envelope === 'string') {
          return (
            <div
              className="dateSeparator comms-font-size-regular tertiary-font-semibold"
              style={{
                ...chatStyles.fontSemiBold12Secondary,
                borderColor: colors.gainsboro,
              }}
            >
              {displayDateTime(envelope, 'date')}
            </div>
          );
        } else {
          return <WhatsappChatItem envelope={envelope} key={index} />;
        }
      })}
    </div>
  );
};
