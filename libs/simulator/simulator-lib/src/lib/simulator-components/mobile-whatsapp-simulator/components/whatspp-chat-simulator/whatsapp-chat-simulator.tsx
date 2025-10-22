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
import { CountryObject } from '../../../../common';
// import { MenuItem } from '../../common/interface';

interface WhatsappChatSimulatorProps {
  changeToZonoMoneySimulator?: (url: string) => void;
  chatContainerRef: React.MutableRefObject<HTMLDivElement | null>;
  closeCountriesDrawer: () => void;
  countryDrawerOpen: boolean;
  groupedMessages: any[];
  onMenuClick: (val: any[], msgId: string) => void;
  openCountriesDrawer: () => void;
  publishInputMessage?: (message: string) => void;
  publishQuickReply: (contextId: string, text: string) => void;
  selectedCountry: CountryObject;
}

export const WhatsappChatSimulator: React.FC<WhatsappChatSimulatorProps> = ({
  changeToZonoMoneySimulator,
  chatContainerRef,
  closeCountriesDrawer,
  countryDrawerOpen,
  groupedMessages,
  onMenuClick,
  openCountriesDrawer,
  publishInputMessage,
  publishQuickReply,
  selectedCountry,
}) => {
  const isTyping = useAppSelector(getShowTypingIndicator);

  const typingIndicatorBubble = () => {
    return (
      <div
        className={`whatsapp-chat-item flexColumnAlStart sender primary-font-regular`}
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
      {groupedMessages.map((item: WidgetMessageEnvelope, index) => {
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
              closeCountriesDrawer={closeCountriesDrawer}
              countryDrawerOpen={countryDrawerOpen}
              envelope={item}
              key={item.timetoken as string}
              onMenuClick={onMenuClick}
              openCountriesDrawer={openCountriesDrawer}
              publishInputMessage={publishInputMessage}
              publishQuickReply={publishQuickReply}
              selectedCountry={selectedCountry}
            />
          );
        }
      })}
    </div>
  );
};
