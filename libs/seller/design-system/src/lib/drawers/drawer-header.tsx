import { Avatar } from '@zonofi/chats-web';
import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';
import { colors, ThemeContext } from '@zonofi/shared';
import React from 'react';
import { Z_SVGS } from '../assets';

interface DrawerHeaderProps {
  onCloseActionDrawer: () => void;
  action: string;
  customerName: string;
}

export const DrawerHeader: React.FC<DrawerHeaderProps> = ({
  onCloseActionDrawer,
  action,
  customerName,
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
            title={customerName}
            id={id}
            emojiId={emojiId}
            variant={'user'}
          />
          {` ${customerName}`}
        </span>
      </div>
      <Z_SVGS.CloseCross
        color={colors.gray.primary}
        onClick={onCloseActionDrawer}
        style={{ cursor: 'pointer' }}
      />
    </div>
  );
};
