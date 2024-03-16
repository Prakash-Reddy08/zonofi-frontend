import React, { useContext, useMemo } from 'react';
import './order-card.scss';
import { OrderCardData } from './order-card-data';
import {
  InvoiceMessage,
  OrderMessage,
  PaymentMesssage,
} from '@zonofi/seller-rtk-store';
import { ChatActionType, MessageType, ThemeContext } from '@zonofi/shared';
import { getOrderCardVariant } from '@zonofi/comms-helpers';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';

interface OrderCardProps {
  data: OrderMessage | PaymentMesssage | InvoiceMessage;
  onActionButton?: (type: ChatActionType) => void;
  type?: MessageType;
  isOwn: boolean;
  buttonIsLoading: {
    [key: string]: boolean;
  };
  text?: string;
}

export const OrderCard: React.FC<OrderCardProps> = ({
  data,
  onActionButton,
  type,
  isOwn,
  buttonIsLoading,
}) => {
  const { theme } = useContext(ThemeContext);
  let variant = useMemo(
    () => type || getOrderCardVariant(data?.status || ''),
    [data?.status, type]
  );
  const loggedInUserType = useGetLoggedInUserType();

  if (type === MessageType.PAYMENT && data.status === 'CNF') {
    variant = 'confirmPaymentReceived';
  }

  const cardData = OrderCardData(
    theme,
    data,
    onActionButton,
    loggedInUserType,
    buttonIsLoading
  )[variant];

  if (type === MessageType.PAYMENT) {
    console.log(data);
    console.log(data);
  }

  return cardData ? (
    <div className={`msg-card ${isOwn ? 'msg-card__isOwn' : ''}`}>
      {cardData?.image && (
        <div>
          <img src={cardData.image} alt={variant} />
        </div>
      )}
      {/* <div
        className={`header header__${variant}`}
        style={theme.fontConfig.semiBold}
      >
        {cardData?.header}
      </div> */}
      <div className="content">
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
      <div className="button-container">
        {cardData?.buttons?.map(
          ({ text, onClick, color = theme.secondary, isLoading }, index) => (
            <button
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
            </button>
          )
        )}
      </div>
    </div>
  ) : null;
};
