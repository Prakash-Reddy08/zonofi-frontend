import { Avatar } from '@zonofi/chats-web';
import { COMMS_SVGS } from '../../assets';
import {
  getCurrentChannel,
  getSelectedCustomerDetails,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { colors, ThemeContext, Tooltip } from '@zonofi/shared';
import React, { useMemo } from 'react';
import { ZoAvatar } from '@zonofi/zo-components';

interface DrawerHeaderProps {
  onCloseActionDrawer: () => void;
  action: string;
  onBackClick?: () => void;
}

export const DrawerHeader: React.FC<DrawerHeaderProps> = ({
  onCloseActionDrawer,
  action,
  onBackClick,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const currentChannel = useAppSelector(getCurrentChannel);
  const { id, channelName, emojiId, channelSubType, customerName } =
    currentChannel || {};
  const pathName = window.location.pathname;
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);

  const channelTitle = useMemo(() => {
    if (pathName.includes('/thread/groups')) {
      return selectedCustomer?.name || '';
    }
    return customerName || channelName || '';
  }, [currentChannel, customerName, selectedCustomer]);

  return (
    <div className="header">
      {onBackClick && (
        <COMMS_SVGS.RightArrow
          style={{
            cursor: 'pointer',
            transform: 'rotate(180deg)',
            marginRight: '12px',
          }}
          onClick={onBackClick}
        />
      )}
      <div className="title">
        <span className="heading" style={theme.fontConfig.regular}>
          {action + ` to`}
        </span>
        <span className="sub-heading" style={theme.fontConfig.semiBold}>
          {/* <Avatar
            size="mini"
            title={channelTitle}
            id={id || ''}
            emojiId={emojiId}
            variant={'user'}
          /> */}
          <ZoAvatar title={channelTitle} />
          {` ${channelTitle}`}
        </span>
      </div>
      <Tooltip title="Close">
        <div className="close" onClick={onCloseActionDrawer}>
          <COMMS_SVGS.CloseCross
            // color={colors.gray.primary}
            // onClick={onCloseActionDrawer}
            style={{ cursor: 'pointer' }}
          />
        </div>
      </Tooltip>
    </div>
  );
};
