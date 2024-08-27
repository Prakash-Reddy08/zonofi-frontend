import { ThemeContext } from '@zonofi/shared';
import * as React from 'react';

export interface SendPriceListFooterProps {
  priceStateData: any;
}

export default function SendPriceListFooter(props: SendPriceListFooterProps) {
  const { priceStateData } = props;
  const { theme } = React.useContext(ThemeContext);
  return (
    <div className="footer">
      <span
        style={{
          ...theme.fontConfig.semiBold,
          fontSize: '14px',
          color: '#1D1D22',
          alignSelf: 'center',
        }}
      >
        {priceStateData.totalSelectedItem} products selected
      </span>
      <button className="footer-button">Continue</button>
    </div>
  );
}
