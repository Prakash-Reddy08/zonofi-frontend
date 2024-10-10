import React, { useContext } from 'react';
import './chat-action-message-info-drawer.scss';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { ThemeContext, colors } from '@zonofi/shared';
import { ChatSVGS } from '@zonofi/chats-common';
import { MessageInsight } from './components/message-insight';
import { useChatActionMessageInfoDrawer } from './hooks/useChatActionMessageInfoDrawer';
import { MessageInsightDetails } from './components/message-insight-details';

export const ChatActionMessageInfoDrawer: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const { selectedMsgState, setSelectedMsgState, onCloseActionDrawer } =
    useChatActionMessageInfoDrawer();

  return (
    <div className="chat-action-message-info-drawer">
      <div className="chat-action-message-info-header">
        {selectedMsgState !== '' ? (
          <COMMS_SVGS.LeftArrow
            color={colors.gray.primary}
            onClick={() => setSelectedMsgState('')}
            style={{ width: 16, height: 16, cursor: 'pointer' }}
          />
        ) : (
          <COMMS_SVGS.CloseCross
            color={colors.gray.primary}
            onClick={onCloseActionDrawer}
            style={{ width: 16, height: 16, cursor: 'pointer' }}
          />
        )}
        <span
          className="comms-font-size-regular"
          style={theme.fontConfig.semiBold}
        >
          {selectedMsgState !== '' ? selectedMsgState : 'Message Info'}
        </span>
      </div>
      <div
        className="chat-action-message-info-preview"
        style={{
          backgroundImage: `url(${ChatSVGS.ChatBackground})`,
          backgroundRepeat: 'repeat',
          backgroundColor: '#FCF9F3',
        }}
      ></div>
      <div className="chat-action-message-info-options">
        {/* <FailedToSend /> */}
        {selectedMsgState !== '' ? (
          <MessageInsightDetails selectedMsgState={selectedMsgState} />
        ) : (
          <MessageInsight
            onSelectMsgState={(val) => setSelectedMsgState(val)}
          />
        )}
      </div>
    </div>
  );
};
