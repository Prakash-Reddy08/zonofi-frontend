import React, { useContext } from 'react';
import './components.scss';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';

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
            200.5%{' '}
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
