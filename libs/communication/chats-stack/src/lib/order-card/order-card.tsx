import React, { useContext, useMemo } from 'react';
import './order-card.scss';
import { OrderCardData } from './order-card-data';
import {
  InvoiceMessage,
  MessageAction,
  OrderMessage,
  PaymentMesssage,
} from '@zonofi/seller-rtk-store';
import { ChatActionType, MessageType, ThemeContext } from '@zonofi/shared';
import { getOrderCardVariant } from '@zonofi/comms-helpers';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import _ from 'lodash';
import { Button } from '@mui/material';

interface OrderCardProps {
  data: OrderMessage | PaymentMesssage | InvoiceMessage;
  onActionButton?: (type: ChatActionType) => void;
  type?: MessageType;
  isOwn: boolean;
  buttonIsLoading: {
    [key: string]: boolean;
  };
  text?: string;
  actions?: MessageAction;
}

export const OrderCard: React.FC<OrderCardProps> = ({
  data,
  onActionButton,
  type,
  isOwn,
  buttonIsLoading,
  actions = {},
}) => {
  const { theme } = useContext(ThemeContext);
  const variant = useMemo(() => {
    if (type === MessageType.PAYMENT && data.status === 'CNF') {
      return 'confirmPaymentReceived';
    }
    return type || getOrderCardVariant(data?.status || '');
  }, [data?.status, type]);

  const loggedInUserType = useGetLoggedInUserType();

  const cardData = OrderCardData(
    theme,
    data,
    onActionButton,
    loggedInUserType,
    buttonIsLoading
  )[variant];

  return cardData ? (
    <div className="msg">
      <div className={`card ${isOwn ? 'card__isOwn' : ''}`}>
        {cardData?.image && (
          <div>
            <img src={cardData.image} alt={variant} />
          </div>
        )}
        <div
          className="content"
          style={
            _.isUndefined(cardData?.buttons) || _.isEmpty(cardData?.buttons)
              ? { border: 'none' }
              : {}
          }
        >
          {cardData?.title && (
            <div
              className="text comms-font-size-medium"
              style={theme.fontConfig.semiBoldRegFW}
            >
              {cardData?.title}
            </div>
          )}
          {cardData?.subHeading}
          {cardData?.subTitle && (
            <div
              className="text comms-font-size-regular"
              style={theme.fontConfig.semiBoldRegFW}
            >
              {cardData?.subTitle}
            </div>
          )}
          {cardData?.infoSection1 && (
            <div>
              {cardData?.infoSection1?.map(({ key, value }, index) => (
                <div className="item comms-font-size-regular" key={index}>
                  <span style={theme.fontConfig.regular}>{key}</span>
                  <span style={theme.fontConfig.semiBoldRegFW}>{value}</span>
                </div>
              ))}
            </div>
          )}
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
                  disabled={isLoading || Object.keys(actions).includes(id)}
                >
                  {isLoading ? 'Please Wait...' : text}
                </Button>
              )
            )}
          </div>
        )}
      </div>
      {variant === 'requirement' && (
        <div
          className={`card ${isOwn ? 'card__isOwn' : ''}`}
          style={{ marginTop: 4, padding: 16 }}
        >
          <span
            style={{
              ...theme.fontConfig.semiBold,
              fontStyle: 'italic',
              fontSize: 14,
              letterSpacing: -0.14,
            }}
            aria-label=""
            role="img"
          >
            💥📄Note: Copy and send this message to get instant estimate. Order
            would be created after your confirmation.💥
          </span>
        </div>
      )}
    </div>
  ) : null;
};
