import React, { useEffect, useRef, useState } from 'react';
import {
  ChatActions,
  ChatSVGS,
  chatStyles,
  useGetChatActions,
} from '@zonofi/simulator-chats-common';
import Popup from 'reactjs-popup';
import { colors, theme } from '@zonofi/simulator-common';
import './chat-actions-menu.scss';
import { PopupActions } from 'reactjs-popup/dist/types';
import {
  getIsJTBDTourActive,
  getCurrentChannelId,
  getCurrentTooltipIndex,
  useAppSelector,
  getCurrentTooltipId,
} from '@zonofi/simulator-store';

interface ChatActionsMenuWebProps {
  onUploadMedia: () => void;
  onCustomerLocked: () => void;
}

export const ChatActionsMenu: React.FC<ChatActionsMenuWebProps> = ({
  onUploadMedia,
  onCustomerLocked,
}) => {
  const channelId = useAppSelector(getCurrentChannelId);
  const currentTooltipIndex = useAppSelector(getCurrentTooltipIndex);
  const currentTooltipId = useAppSelector(getCurrentTooltipId);
  const isJTBDTourActive = useAppSelector(getIsJTBDTourActive);
  const actionEvents: Partial<Record<ChatActions, () => void>> = {
    media: onUploadMedia,
  };
  const ref = useRef<PopupActions>(null);
  const [iconClass, setIconClass] = useState('');
  const chatActions = useGetChatActions({
    channelId,
    actionEvents,
    onCustomerLocked,
  }).filter(({ hideInWeb: hide = false }) => !hide);

  const onClose = () => {
    setIconClass('');
    ref?.current?.close();
  };

  useEffect(() => {
    if (
      isJTBDTourActive &&
      currentTooltipIndex === 0 &&
      currentTooltipId === 'send-invoice'
    ) {
      setIconClass('rotate-45');
    }
  }, [currentTooltipId, currentTooltipIndex, isJTBDTourActive]);

  return (
    <Popup
      open={iconClass?.length !== 0}
      ref={ref}
      trigger={
        <ChatSVGS.AddButton
          className={`options-icon ${iconClass}`}
          style={{ cursor: 'pointer' }}
          width={28}
          height={28}
          color={theme.text.highlight}
        />
      }
      on={['click', 'hover']}
      position={'top left'}
      arrow={false}
      onOpen={() => setIconClass('rotate-45')}
      onClose={() => setIconClass('')}
      closeOnDocumentClick={true}
    >
      <div className="options-menu" style={{ background: colors.white }}>
        {chatActions.map(
          ({ icon, onPress, title, disabled = false }, index) => {
            const Icon = ChatSVGS[icon];
            return (
              <div
                className="item"
                onClick={() => {
                  onPress();
                  onClose();
                }}
                key={index}
                style={{ cursor: disabled ? 'not-allowed' : 'pointer' }}
              >
                <Icon className="image" color={theme.text.secondary} />
                <span
                  className="comms-font-size-regular text"
                  style={
                    disabled
                      ? chatStyles.fontRegular14Secondary
                      : chatStyles.fontRegular14Primary
                  }
                >
                  {title}
                </span>
              </div>
            );
          }
        )}
      </div>
    </Popup>
  );
};
