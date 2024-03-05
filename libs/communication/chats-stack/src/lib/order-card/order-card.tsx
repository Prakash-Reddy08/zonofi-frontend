import React, { useContext, useMemo } from 'react';
import './order-card.scss';
import { displayData } from './display-data';
import { OrderMessage } from '@zonofi/seller-rtk-store';
import { ChatActionType, ThemeContext } from '@zonofi/shared';
import { getOrderCardVariant } from '@zonofi/comms-helpers';

interface OrderCardProps {
  data: OrderMessage;
  onActionButton?: (
    type: ChatActionType,
    orderId: number,
    customerId: string
  ) => void;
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

  const cardData = displayData(theme, data, onActionButton)[variant];

  return (
    <div className="msg-card">
      {/* <div className={`header header__${variant}`}>{cardData?.header}</div> */}
      <div className="content">
        <div className="title" style={theme.fontConfig.semiBoldRegFW}>
          {cardData?.title}
        </div>
        {cardData?.subHeading && (
          <div className="title" style={theme.fontConfig.regular}>
            {cardData?.subHeading}
          </div>
        )}
        {cardData.infoSection1?.map(({ key, value }, index) => (
          <div className="item" key={index}>
            <span style={theme.fontConfig.regular}>{key}</span>
            <span style={theme.fontConfig.semiBoldRegFW}>{value}</span>
          </div>
        ))}
        {/* <div className="divider" /> */}
        {/* {cardData.infoSection2.map(({ key, value }, index) => (
          <div className="item" key={index}>
            <span style={theme.fontConfig.regular}>{key}</span>
            <span style={theme.fontConfig.regular}>{value}</span>
          </div>
        ))} */}
      </div>
      <div className="button-container">
        {cardData.buttons?.map(({ text, onClick }) => (
          <button
            style={{ ...theme.fontConfig.semiBold, color: theme.secondary }}
            onClick={onClick}
          >
            {text}
          </button>
        ))}
      </div>
    </div>
  );
};
