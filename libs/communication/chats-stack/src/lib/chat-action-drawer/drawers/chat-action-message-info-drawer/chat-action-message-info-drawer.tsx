import React, { useContext } from 'react';
import './chat-action-message-info-drawer.scss';
import {
  closeChatActionDrawer,
  dispatch,
  getChatActionDrawer,
  updateChatActionDrawer,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { ThemeContext, colors } from '@zonofi/shared';
import { ChatSVGS } from '@zonofi/chats-common';
import { FailedToSend } from './components/failed-to-send';
import { MessageInsight } from './components/message-insight';
import { ChatActionType } from '@zonofi/common';

export const ChatActionMessageInfoDrawer: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const actionDrawer = useAppSelector(getChatActionDrawer);

  const onCloseActionDrawer = () => {
    dispatch(
      updateChatActionDrawer({
        open: false,
        type: ChatActionType.DETAILS,
      })
    );
  };

  return (
    <div className="chat-action-message-info-drawer">
      <div className="chat-action-message-info-header">
        <COMMS_SVGS.CloseCross
          color={colors.gray.primary}
          onClick={onCloseActionDrawer}
          style={{ width: '16px', height: '16px', cursor: 'pointer' }}
        />
        <span
          className="comms-font-size-regular"
          style={theme.fontConfig.semiBold}
        >
          Message Info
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
        <MessageInsight />
      </div>
    </div>
  );
};
