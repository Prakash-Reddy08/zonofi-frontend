import { Avatar } from '@zonofi/chats-web';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';
import { colors, ThemeContext } from '@zonofi/shared';
import React from 'react';

interface DrawerHeaderProps {
  onCloseActionDrawer: () => void;
  action: string;
}

export const DrawerHeader: React.FC<DrawerHeaderProps> = ({
  onCloseActionDrawer,
  action,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const currentChannel = useAppSelector(getCurrentChannel);
  const { id, channelName, emojiId } = currentChannel || {};

  return (
    <div className="header">
      <div className="title">
        <span className="heading" style={theme.fontConfig.regular}>
          {action + ` to`}
        </span>
        <span className="sub-heading" style={theme.fontConfig.semiBold}>
          <Avatar
            size="mini"
            title={channelName}
            id={id}
            emojiId={emojiId}
            variant={'user'}
          />
          {` ${channelName}`}
        </span>
      </div>
      <COMMS_SVGS.CloseCross
        color={colors.gray.primary}
        onClick={onCloseActionDrawer}
        style={{ cursor: 'pointer' }}
      />
    </div>
  );
};
