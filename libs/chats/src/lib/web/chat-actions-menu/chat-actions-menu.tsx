import React, { useRef, useState } from 'react';
import { ChatSVGS, chatStyles, useGetChatActions } from '../../common';
import Popup from 'reactjs-popup';
import { colors, theme } from '@zonofi/common';
import './chat-actions-menu.scss';

export const ChatActionsMenu: React.FC = () => {
  const ref = useRef(null);
  const [iconClass, setIconClass] = useState('');
  const chatActions = useGetChatActions();

  const closePopUpAndContinue = (onClickOption: () => void) => {
    setIconClass('');
    onClickOption();
  };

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
                onClick={() => closePopUpAndContinue(onPress)}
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
