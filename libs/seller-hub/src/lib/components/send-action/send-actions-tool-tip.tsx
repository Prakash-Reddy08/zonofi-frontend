import React, { useMemo, useRef } from 'react';
import Popup from 'reactjs-popup';
import { ReactComponent as ThreeDot } from '@zonofi/svg-icons/three-dot.svg';
import { ReactComponent as ShareIcon } from '@zonofi/svg-icons/forward-icon.svg';
import { PopupActions } from 'reactjs-popup/dist/types';
import { SVGS } from '../../assets';
import { TouchableOpacity } from '../../common';
import './send-actions-tool-tip.scss';

export type ActionType = 'ORDER' | 'INVOICE' | 'PAYMENT' | 'DISPACH_NOTE';

interface ActionItem {
  key: string;
  icon: string | React.FC<React.SVGProps<SVGSVGElement>>;
  text: string;
  onPress?: () => void;
}

interface SendActionTooltipProps {
  type: ActionType;
  onInvoicePress?: () => void;
  onPaymentRequest?: () => void;
  onShareInvoice?: () => void;
  onSendPayment?: () => void;
  onSendDispatchNote?: () => void;
  onSendOrderReceipt?: () => void;
}

export const SendActionTooltip: React.FC<SendActionTooltipProps> = ({
  type,
  onInvoicePress,
  onPaymentRequest,
  onShareInvoice,
  onSendPayment,
  onSendDispatchNote,
  onSendOrderReceipt,
}) => {
  const popupRef = useRef<PopupActions>(null);

  const actionConfig: Record<ActionType, ActionItem[]> = useMemo(
    () => ({
      ORDER: [
        {
          key: 'orderReciept',
          icon: SVGS.OrdersBlackIcon,
          text: 'Send OrderReciept',
          onPress: onSendOrderReceipt,
        },
      ],
      INVOICE: [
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

      PAYMENT: [
        {
          key: 'sendPayment',
          icon: SVGS.SendPayment,
          text: 'Send Payment',
          onPress: onSendPayment,
        },
      ],

      DISPACH_NOTE: [
        {
          key: 'sendDispatchNote',
          icon: SVGS.Notepad,
          text: 'Send Dispatch Note',
          onPress: onSendDispatchNote,
        },
      ],
    }),
    [
      onInvoicePress,
      onPaymentRequest,
      onShareInvoice,
      onSendPayment,
      onSendDispatchNote,
    ]
  );

  const toolTipActions = actionConfig[type];

  const handleActionPress = (onPress?: () => void) => {
    onPress?.();
    popupRef.current?.close();
  };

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
        {toolTipActions.map(({ key, icon: Icon, text, onPress }) => (
          <TouchableOpacity
            key={key}
            className="tool-tip-container--content"
            onPress={() => handleActionPress(onPress)}
          >
            {typeof Icon === 'string' ? (
              <img src={Icon} alt="" />
            ) : (
              <Icon width={20} height={20} />
            )}
            <span className="tool-tip-container--text font-regular">
              {text}
            </span>
          </TouchableOpacity>
        ))}
      </div>
    </Popup>
  );
};
