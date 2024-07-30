import { COMMS_SVGS } from '@zonofi/communication-components';
import { ThemeContext, colors } from '@zonofi/shared';
import moment from 'moment';
import React from 'react';
import { Avatar } from '../../../avatar';
import {
  OfflinePaymentDetails,
  getCurrentChannel,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { PaymentStatusTags } from '@zonofi/commerce-common';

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
  const loggedInUserType = useGetLoggedInUserType();
  const currentChannel = useAppSelector(getCurrentChannel);

  return (
    <section className="header-section">
      <div className="header-content">
        <div className="title" style={theme.fontConfig.regular}>
          Payment Details of{' '}
          {currentChannel?.channelName && (
            <span className="customer">
              <Avatar
                id={data?.inviteId ?? ''}
                size={'below_medium'}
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
        {/* {loggedInUserType !== 'distributor' ? (
          <COMMS_SVGS.AccessibilityIcon
            width={22}
            height={22}
            style={{ cursor: 'pointer' }}
            onClick={onOpenKeyboardInfo}
          />
        ) : null} */}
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
