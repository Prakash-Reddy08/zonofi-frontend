import { COMMS_SVGS } from '@zonofi/communication-components';
import { ThemeContext, colors } from '@zonofi/shared';
import moment from 'moment';
import React, { useState } from 'react';
import { Avatar } from '../../../avatar';
import { OrderData } from './interface';
import { KeyboardShortcutInfo } from './keyboard-shortcut-info';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';

interface DetailsHeaderProps {
  data: OrderData;
  onClose: () => void;
}

export const DetailsHeader: React.FC<DetailsHeaderProps> = ({
  data,
  onClose,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const [showKeyboardShortcuts, setShowKeyboardShortcuts] = useState(false);
  const loggedInUserType = useGetLoggedInUserType();
  const currentChannel = useAppSelector(getCurrentChannel);

  return (
    <section className="header-section">
      <div className="header-content">
        <div className="title" style={theme.fontConfig.regular}>
          Order Details of{' '}
          {data?.customerName && (
            <span className="customer">
              <Avatar
                id={data?.customerId}
                size={'x_mini'}
                title={currentChannel?.channelName}
              />
              <span
                style={{
                  ...theme.fontConfig.bold,
                  color: theme.text.primary,
                  marginLeft: -4,
                }}
              >
                {currentChannel?.channelName}
              </span>
            </span>
          )}
        </div>
        <div
          className="sub-title"
          style={{
            ...theme.fontConfig.semiBold,
            color: theme.text.primary,
          }}
        >
          <div className="sub-title-item">
            <COMMS_SVGS.DateSkyBg />
            {moment(data?.createdDate).format('D MMM YYYY, hh:mm')}
          </div>
          <div className="sub-title-item">
            <COMMS_SVGS.ThreadOrangeBg />
            {data?.orderNumber && (
              <div style={theme.fontConfig.semiBold}>
                {`Order No: ${data?.orderNumber || '-'}`}
              </div>
            )}
          </div>
          {data?.status && (
            <div className="tag" style={theme.fontConfig.bold}>
              {data.status}
            </div>
          )}
        </div>
      </div>
      <div className="header-close">
        {loggedInUserType !== 'distributor' ? (
          <COMMS_SVGS.AccessibilityIcon
            width={22}
            height={22}
            style={{ cursor: 'pointer' }}
            onClick={() => setShowKeyboardShortcuts(true)}
          />
        ) : null}
        <COMMS_SVGS.CloseCross
          color={colors.gray.primary}
          onClick={onClose}
          style={{ cursor: 'pointer' }}
        />
      </div>
      <KeyboardShortcutInfo
        onClickClose={() => setShowKeyboardShortcuts(false)}
        showKeyboardShortcuts={showKeyboardShortcuts}
      />
    </section>
  );
};
