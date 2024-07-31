import React, { useContext, useMemo, useState } from 'react';
import { ThemeContext, colors } from '@zonofi/shared';
import { useAppSelector, getCurrentChannel } from '@zonofi/seller-rtk-store';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { Avatar } from '../../../avatar';
import './chat-details-header.scss'

interface ChatDetailsHeader {
  onClose: () => void;
}

export const ChatDetailsHeader: React.FC<ChatDetailsHeader> = ({ onClose }) => {
  const { theme } = useContext(ThemeContext);
  const currentChannel = useAppSelector(getCurrentChannel);

  return (
    <section className="header-section">
      <div className="header-content">
        <div className="title" style={theme.fontConfig.regular}>
          Send Campaign to
        </div>
        {currentChannel?.channelName && (
          <div className="customer">
            <Avatar
              size="below_medium"
              title={currentChannel?.channelName}
              id={currentChannel?.id}
              imgUrl={''}
              emoji={currentChannel?.emojiId}
              fontClass={'campaign-avtar-font'}
            />
            <span
              style={{
                ...theme.fontConfig.semiBold,
                color: theme.text.primary,
                marginLeft: -4,
              }}
              className="comms-font-size-regular"
            >
              {currentChannel?.channelName}
            </span>
          </div>
        )}
      </div>
      <div className="header-close">
        <COMMS_SVGS.CloseCross
          height={22}
          color={colors.gray.primary}
          onClick={onClose}
          style={{ cursor: 'pointer' }}
        />
      </div>
    </section>
  );
};
