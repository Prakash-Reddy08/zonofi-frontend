import { ThemeContext } from '@zonofi/shared';
import * as React from 'react';

export interface SendPriceListFooterProps {}

export default function SendPriceListFooter(props: SendPriceListFooterProps) {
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
        10 products selected
      </span>
      <button className="footer-button">Continue</button>
    </div>
  );
}
