import React, { useContext } from 'react';
import './components.scss';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';

interface OrderCardProps {
  eachCardDetails: {
    id?: number;
    text: string;
    value: string;
    upValue: string;
  };
}

const OrderCard: React.FC<OrderCardProps> = ({ eachCardDetails }) => {
  const { id, text, value, upValue } = eachCardDetails;
  const { theme } = useContext(ThemeContext);

  return (
    <div className="each-order-card">
      <span
        style={{
          ...theme.fontConfig.regular,
          fontSize: '14px',
          color: '#2E333C',
        }}
      >
        {text}
      </span>
      <span
        style={{
          ...theme.fontConfig.semiBold,
          fontSize: '20px',
          color: '#414854',
        }}
      >
        {value.toLocaleString()}
      </span>
      <div style={{ display: 'flex' }}>
        <img
          alt="trending-up"
          src={SHARED_SVGS.TrendingUp}
          style={{ marginRight: '4px' }}
        />
        <span>
          <span
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: '12px',
              color: '#3FC227',
            }}
          >
            {' '}
            {upValue}%{' '}
          </span>
          <span
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: '12px',
              color: '#606060',
            }}
          >
            {' '}
            Up from Yesterday
          </span>
        </span>
      </div>
    </div>
  );
};

export default OrderCard;