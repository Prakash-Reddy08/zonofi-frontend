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
    <div className="action-footer">
      <div className="action-bar">
        <span className="selected-text" style={theme.fontConfig.semiBold}>
          {`${props.numberOfSelectedProducts} products Selected`}
        </span>
        <button
          style={theme.fontConfig.semiBold}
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
          {props.currentStep === 2 ? 'Sand Prices' : 'Continue'}
        </button>
      </div>
    </div>
  );
}
