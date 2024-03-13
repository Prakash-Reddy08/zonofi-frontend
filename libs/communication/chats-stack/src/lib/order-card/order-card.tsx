import React, { useContext, useMemo } from 'react';
import './order-card.scss';
import { OrderCardData } from './order-card-data';
import { OrderMessage, PaymentMesssage } from '@zonofi/seller-rtk-store';
import { ChatActionType, ThemeContext } from '@zonofi/shared';
import { getOrderCardVariant } from '@zonofi/comms-helpers';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';

interface OrderCardProps {
  data: OrderMessage | PaymentMesssage;
  onActionButton?: (type: ChatActionType) => void;
}

export const OrderCard: React.FC<OrderCardProps> = ({
  data,
  onActionButton,
}) => {
  const { theme } = useContext(ThemeContext);
  const variant = useMemo(
    () => getOrderCardVariant(data?.status || ''),
    [data?.status]
  );
  const loggedInUserType = useGetLoggedInUserType();

  const cardData = OrderCardData(theme, data, onActionButton, loggedInUserType)[
    (data as PaymentMesssage)?.type || variant
  ];

  return (
    <div className="msg-card">
      {cardData?.image && (
        <div>
          <img src={cardData.image} />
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
        <div>
          {cardData?.infoSection1?.map(({ key, value }, index) => (
            <div className="item comms-font-size-regular" key={index}>
              <span style={theme.fontConfig.regular}>{key}</span>
              <span style={theme.fontConfig.semiBoldRegFW}>{value}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="button-container">
        {cardData?.buttons?.map(
          ({ text, onClick, color = theme.secondary }, index) => (
            <button
              style={{
                ...theme.fontConfig.semiBold,
                color,
                borderBottomWidth:
                  index === cardData?.buttons?.length - 1 ? 0 : 1,
              }}
              onClick={onClick}
              className="comms-font-size-regular"
            >
              {text}
            </button>
          )
        )}
      </div>
    </div>
  );
};
