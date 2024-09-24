import { ThemeContext } from '@zonofi/shared';
import * as React from 'react';

export interface SearchAndAddProductsDrawerFooterProps {
  numberOfSelectedProducts: number;
  onContinue: () => void;
}

export default function SearchAndAddProductsDrawerFooter(
  props: SearchAndAddProductsDrawerFooterProps
) {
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
        {props.numberOfSelectedProducts}
        <span style={{ marginLeft: 4 }}>Selected</span>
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
        Add to Price List
      </button>
    </div>
  );
}
