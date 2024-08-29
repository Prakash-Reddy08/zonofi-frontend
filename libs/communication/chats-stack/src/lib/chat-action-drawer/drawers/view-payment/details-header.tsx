import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { ThemeContext, colors } from '@zonofi/shared';
import moment from 'moment';
import React from 'react';
import {
  OfflinePaymentDetails,
  getCurrentChannel,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { PaymentStatusTags } from '@zonofi/commerce-common';
import { Avatar } from '@zonofi/chats-web';

interface DetailsHeaderProps {
  data: OfflinePaymentDetails | undefined;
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
  const currentChannel = useAppSelector(getCurrentChannel);

  return (
    <section className="header-section">
      <div className="header-content">
        <div className="title" style={theme.fontConfig.regular}>
          Payment Details of{' '}
          {currentChannel?.channelName && (
            <span className="customer">
              <Avatar
                id={currentChannel?.id ?? ''}
                size={'mini'}
                title={currentChannel?.channelName}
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
              {moment(data?.paymentDate).format('MMM D, hh:mm')}
            </span>
          </div>
          <div className="sub-title-item">
            <COMMS_SVGS.ThreadOrangeBg />
            {data?.instrumentNumber && (
              <span
                style={theme.fontConfig.semiBold}
                className="comms-font-size-regular"
              >
                {`Reference Number : ${data?.instrumentNumber || '-'}`}
              </span>
            )}
          </div>
          {data?.status && <PaymentStatusTags paymentStatus={data?.status} />}
        </div>
      </div>
      <div className="header-close">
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
