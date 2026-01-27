import React, { useMemo, useRef } from 'react';
import Popup from 'reactjs-popup';
import { ReactComponent as ThreeDot } from '@zonofi/svg-icons/three-dot.svg';
import { ReactComponent as ShareIcon } from '@zonofi/svg-icons/forward-icon.svg';
import { PopupActions } from 'reactjs-popup/dist/types';
import { SVGS } from '../../assets';
import { TouchableOpacity } from '../../common';

interface InvoiceActionsProps {
  onInvoicePress: () => void;
  onPaymentRequest: () => void;
  onShareInvoice?: () => void;
}

export const InvoiceActions: React.FC<InvoiceActionsProps> = ({
  onInvoicePress,
  onPaymentRequest,
  onShareInvoice,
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
      ...(onShareInvoice
        ? [
            {
              key: 'shareInvoice',
              icon: ShareIcon,
              text: 'Share Invoice',
              onPress: onShareInvoice,
            },
          ]
        : []),
    ],
    [onPaymentRequest, onInvoicePress, onShareInvoice]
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
      <div className="tool-tip-container">
        {toolTipAction.map((item, index) => (
          <TouchableOpacity
            key={index}
            className="tool-tip-container--content"
            onPress={() => {
              item?.onPress();
              popupRef.current?.close();
            }}
          >
            {typeof item.icon === 'string' ? (
              <img src={item.icon} alt="" />
            ) : (
              <item.icon width={20} height={20} />
            )}
            <span className="tool-tip-container--text font-regular">
              {item?.text}
            </span>
          </TouchableOpacity>
        ))}
      </div>
    </Popup>
  );
};
