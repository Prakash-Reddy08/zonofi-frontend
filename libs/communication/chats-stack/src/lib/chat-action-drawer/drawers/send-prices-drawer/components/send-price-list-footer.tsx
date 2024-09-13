import { ThemeContext } from '@zonofi/shared';
import * as React from 'react';

export interface SendPriceListFooterProps {
  currentStep: number;
  numberOfSelectedProducts: number;
  onContinue: () => void;
}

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
        {props.numberOfSelectedProducts} products selected
      </span>
      <button
        className="footer-button"
        // style={theme.fontConfig.semiBold}
        onClick={() => {
          props.onContinue();
          // console.log(
          //   MessageType.PRICE_LIST,
          //   messageData,
          //   note,
          //   'I am not here'
          // );
          // publishMessage(MessageType.PRICE_LIST, messageData, note, false);
          // onCloseActionDrawer();
        }}
      >
        {props.currentStep === 2 ? 'Send Prices' : 'Continue'}
      </button>
    </div>
  );
}
