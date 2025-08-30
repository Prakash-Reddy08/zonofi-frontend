import React, { useMemo, useRef } from 'react';
import Popup from 'reactjs-popup';
import { ReactComponent as ThreeDot } from '@zonofi/svg-icons/three-dot.svg';
import { PopupActions } from 'reactjs-popup/dist/types';
import { SVGS } from '../../assets';
import { TouchableOpacity, View, Text } from '../../common';

interface InvoiceActionsProps {
  onInvoicePress: () => void;
  onPaymentRequest: () => void;
}

export const InvoiceActions: React.FC<InvoiceActionsProps> = ({
  onInvoicePress,
  onPaymentRequest,
}) => {
  const popupRef = useRef<PopupActions>(null);

  const toolTipAction = useMemo(
    () => [
      {
        key: 'paymentRequest',
        icon: SVGS.SendPayment,
        text: 'Send Payment Request',
        onPress: onPaymentRequest,
      },
      {
        key: 'sendInvoices',
        icon: SVGS.SendInvoice,
        text: 'Send Invoices',
        onPress: onInvoicePress,
      },
    ],
    [onPaymentRequest, onInvoicePress]
  );

  return (
    <Popup
      ref={popupRef}
      trigger={
        <div className="tool-tip-trigger">
          <ThreeDot color="#ffffff" />
        </div>
      }
      position="bottom right"
      closeOnDocumentClick
      nested
      arrow={false}
    >
      <View className="tool-tip-container">
        {toolTipAction.map((item, index) => (
          <TouchableOpacity
            key={index}
            className="tool-tip-container--content"
            onPress={() => {
              item.onPress();
              popupRef.current?.close();
            }}
          >
            <img src={item.icon} alt="" />
            <Text className="tool-tip-container--text font-regular">
              {item.text}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </Popup>
  );
};
