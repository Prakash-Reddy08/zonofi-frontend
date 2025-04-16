import { ZoButton } from '@zonofi/zo-components';
import React from 'react';

export const SendInvoiceDrawerFooter: React.FC = () => {
  return (
    <div className="send-invoice-drawer-footer">
      <ZoButton
        label={'Cancel'}
        onClick={() => {}}
        className="send-invoice-drawer-footer-cancel"
      />
      <ZoButton
        label={'Send Invoice'}
        onClick={() => {}}
        className="send-invoice-drawer-footer-send"
      />
    </div>
  );
};
