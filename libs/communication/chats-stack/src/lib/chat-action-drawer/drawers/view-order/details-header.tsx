import { COMMS_SVGS } from '@zonofi/communication-components';
import { OrderStatusTags, ThemeContext, colors } from '@zonofi/shared';
import moment from 'moment';
import React, { useState } from 'react';
import { Avatar } from '../../../avatar';
import { OrderData } from './interface';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';
import { OrderEditKeyboardShortcutInfo } from './order-edit-keyboard-shortcut-info';

interface DetailsHeaderProps {
  data: OrderData;
  onClose: () => void;
  onOpenKeyboardInfo: () => void;
  hideCloseIcon: boolean | undefined;
}

export const DetailsHeader: React.FC<DetailsHeaderProps> = ({
  data,
  onClose,
  onOpenKeyboardInfo,
  hideCloseIcon,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const loggedInUserType = useGetLoggedInUserType();
  const currentChannel = useAppSelector(getCurrentChannel);

  const getStatus = (status: string) => {
    switch (status?.toUpperCase()) {
      case 'SUBMITTEDBYCUSTOMER':
        return 'SUBMITTED';
      case 'APPROVED':
        return 'APPROVED BY CFA';
      case 'WaitingForCNF':
        return 'WAITING FOR CNF';
      default:
        return status?.toUpperCase();
    }
  };

  return (
    <section className="header-section">
      <div className="header-content">
        <div className="title" style={theme.fontConfig.regular}>
          Order Details of{' '}
          {currentChannel?.channelName && (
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
                className="comms-font-size-regular"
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
            <span className="comms-font-size-regular">
              {moment(data?.createdDate).format('MMM D, hh:mm')}
            </span>
          </div>
          <div className="sub-title-item">
            <COMMS_SVGS.ThreadOrangeBg />
            {data?.orderNumber && (
              <span
                style={theme.fontConfig.semiBold}
                className="comms-font-size-regular"
              >
                {`Order No: ${data?.orderNumber || '-'}`}
              </span>
            )}
          </div>
          {console.log(data?.status, getStatus(data.status), 'STATUS...')}
          {data?.status && (
            <OrderStatusTags
              orderStatus={getStatus(data.status)}
              inList={false}
            />
          )}
        </div>
      </div>
      <div className="header-close">
        {loggedInUserType !== 'distributor' ? (
          <COMMS_SVGS.AccessibilityIcon
            width={22}
            height={22}
            style={{ cursor: 'pointer' }}
            onClick={onOpenKeyboardInfo}
          />
        ) : null}
        {!hideCloseIcon && (
          <COMMS_SVGS.CloseCross
            height={22}
            color={colors.gray.primary}
            onClick={onClose}
            style={{ cursor: 'pointer' }}
          />
        )}
      </div>
    </section>
  );
};
