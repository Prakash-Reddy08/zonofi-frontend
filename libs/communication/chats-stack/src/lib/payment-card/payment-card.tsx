import { ThemeContext } from '@zonofi/shared';
import React, { useContext, useMemo } from 'react';
import './payment-card.scss';
import {
  Media,
  PaymentMesssage,
  getCurrentChannel,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { PaymentCardData } from './payment-card-data';
import _ from 'lodash';
import { Button } from '@mui/material';

interface PaymentRequestCardProps {
  isOwn: boolean;
  data: PaymentMesssage;
  media?: Media;
}

export const PaymentCard: React.FC<PaymentRequestCardProps> = ({
  isOwn,
  data,
  media,
}) => {
  const { theme } = useContext(ThemeContext);

  const variant = useMemo(() => data?.status, [data?.status]);
  const currentChannel = useAppSelector(getCurrentChannel);
  const channelName = currentChannel?.channelName;

  const cardData = PaymentCardData(
    theme,
    channelName,
    data,
    media?.cUrl || media?.path || ''
  )[variant];

  //    Note: For easy payment, scan the provided QR code with your UPI app.

  return (
    <div className={`payment-request ${isOwn ? 'payment-request__isOwn' : ''}`}>
      {cardData?.header && (
        <div
          className="card-header"
          style={{
            ...theme.fontConfig.semiBold,
            backgroundColor: theme.secondary,
          }}
        >
          {cardData?.header}
        </div>
      )}
      <div
        className="card-content"
        style={
          _.isUndefined(cardData?.buttons) || _.isEmpty(cardData?.buttons)
            ? { border: 'none' }
            : {}
        }
      >
        <div>
          <img src={cardData?.image} alt={variant} />
        </div>
        <div
          className="text comms-font-size-medium"
          style={theme.fontConfig.semiBoldRegFW}
        >
          {cardData?.title}
        </div>
        {cardData?.content}
      </div>
      {cardData?.buttons?.length !== 0 && (
        <div className="button-container">
          {cardData?.buttons?.map(
            (
              { id, text, onClick, color = theme.secondary, isLoading },
              index
            ) => (
              <Button
                variant="text"
                key={index}
                style={{
                  ...theme.fontConfig.semiBold,
                  color,
                  borderBottomWidth:
                    index === cardData?.buttons?.length - 1 ? 0 : 1,
                }}
                onClick={onClick}
                className="comms-font-size-regular"
                disabled={isLoading}
              >
                {isLoading ? 'Please Wait...' : text}
              </Button>
            )
          )}
        </div>
      )}
    </div>
  );
};
