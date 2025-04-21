import React from 'react';
import { MessageStatus } from './interface';
import { SHARED_SVGS } from '@zonofi/shared';
import './invoice-message-status.scss';

export const InvoiceMessageStatus: React.FC<{
  messageStatus: MessageStatus | null;
}> = ({ messageStatus }) => {
  return (
    <div className="invoice-message-status">
      <img
        src={
          messageStatus === MessageStatus.MESSAGEE_DELIVERD
            ? SHARED_SVGS.Deliverd
            : messageStatus === MessageStatus.MESSAGEE_SEEN
            ? SHARED_SVGS.Seen
            : messageStatus === MessageStatus.MESSAGEE_SENT
            ? SHARED_SVGS.Sent
            : '-'
        }
        alt=""
      />
      <span
        className={`invoice-message-status-text-${
          messageStatus === MessageStatus.MESSAGEE_DELIVERD
            ? 'delivered'
            : messageStatus === MessageStatus.MESSAGEE_SEEN
            ? 'seen'
            : messageStatus === MessageStatus.MESSAGEE_SENT
            ? 'sent'
            : '-'
        }`}
      >
        {messageStatus === MessageStatus.MESSAGEE_DELIVERD
          ? 'Delivered'
          : messageStatus === MessageStatus.MESSAGEE_SEEN
          ? 'Seen'
          : messageStatus === MessageStatus.MESSAGEE_SENT
          ? 'Sent'
          : '-'}
      </span>
    </div>
  );
};
