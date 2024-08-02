import React, { useContext } from 'react';
import './components.scss';
import { ThemeContext } from '@zonofi/shared';

const OrderCard = () => {
  const { theme } = useContext(ThemeContext);
  return (
    <div className="order-card">
      <span
        style={{
          ...theme.fontConfig.regular,
          fontSize: '14px',
          color: '#2E333C',
        }}
      >
        Total Orders Created
      </span>
      <span
        style={{
          ...theme.fontConfig.semiBold,
          fontSize: '20px',
          color: '#414854',
        }}
      >
        15
      </span>
      <span
        style={{
          ...theme.fontConfig.semiBold,
          fontSize: '12px',
          color: '#606060',
        }}
      >
        200.5% Up from Yesterday
      </span>
    </div>
  );
};

export default OrderCard;
