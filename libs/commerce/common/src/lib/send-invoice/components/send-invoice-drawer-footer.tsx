import { ZoButton } from '@zonofi/zo-components';
import React from 'react';

export const SendInvoiceDrawerFooter: React.FC<{
  sendInvoiceClick: () => void;
  onClose: () => void;
}> = ({ sendInvoiceClick, onClose }) => {
  return (
    <div className="send-invoice-drawer-footer">
      <ZoButton
        label={'Cancel'}
        onClick={onClose}
        className="send-invoice-drawer-footer-cancel"
      />
      <ZoButton
        label={'Send Invoice'}
        onClick={sendInvoiceClick}
        className="send-invoice-drawer-footer-send"
      />
    </div>
  );
};
