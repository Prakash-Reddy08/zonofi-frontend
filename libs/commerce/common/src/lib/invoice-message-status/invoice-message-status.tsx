import React, { useMemo } from 'react';
import { MessageStatus } from './interface';
import { SHARED_SVGS } from '@zonofi/shared';
import './invoice-message-status.scss';

export const InvoiceMessageStatus: React.FC<{
  messageStatus: MessageStatus | null;
}> = ({ messageStatus }) => {
  const statusDetails = useMemo(() => {
    switch (messageStatus) {
      case MessageStatus.MESSAGE_DELIVERED:
        return {
          img: SHARED_SVGS.Deliverd,
          text: 'Delivered',
          classSuffix: 'delivered',
        };
      case MessageStatus.MESSAGE_SEEN:
        return {
          img: SHARED_SVGS.Seen,
          text: 'Seen',
          classSuffix: 'seen',
        };
      case MessageStatus.MESSAGE_SENT:
        return {
          img: SHARED_SVGS.Sent,
          text: 'Sent',
          classSuffix: 'sent',
        };
      default:
        return {
          img: '-',
          text: '-',
          classSuffix: '-',
        };
    }
  }, [messageStatus]);
  return (
    <div className="invoice-message-status">
      <img src={statusDetails.img} alt="" />
      <span
        className={`invoice-message-status-text-${statusDetails.classSuffix}`}
      >
        {statusDetails.text}
      </span>
    </div>
  );
};
