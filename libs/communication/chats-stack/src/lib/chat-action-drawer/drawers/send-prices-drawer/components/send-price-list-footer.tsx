import { ThemeContext } from '@zonofi/shared';
import * as React from 'react';

export interface SendPriceListFooterProps {
  numberOfSelectedProducts: number;
  onContinue: () => void;
  numberOfModifiedProducts: number;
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
        {props.numberOfModifiedProducts} of {props.numberOfSelectedProducts}
        <span style={{ marginLeft: 4 }}>Modified</span>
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
        Next
      </button>
    </div>
  );
}
