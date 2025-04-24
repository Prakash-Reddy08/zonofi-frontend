import { Drawer } from '@mui/material';
import React from 'react';
import './send-invoice-drawer.scss';
import { SendInvoiceDrawerHeader } from './send-invoice-drawer-header';
import { SendInvoiceDrawerBody } from './send-invoice-drawer-body';
import { SendInvoiceDrawerFooter } from './send-invoice-drawer-footer';
import { useSendInvoiceDrawer } from '../hooks/use-send-invoice-drawer';

interface SendInvoiceDrawerProps {
  drawerOpen: boolean;
  onClose: () => void;
  selectedInvoiceId: string;
}

export const SendInvoiceDrawer: React.FC<SendInvoiceDrawerProps> = ({
  drawerOpen,
  onClose,
  selectedInvoiceId,
}) => {
  const { invoice, sendInvoiceClick, fetchDownload } = useSendInvoiceDrawer({
    invoiceId: selectedInvoiceId,
    drawerOpen: drawerOpen,
    onClose: onClose,
  });
  return (
    <Drawer
      open={drawerOpen}
      onClose={onClose}
      anchor="right"
      PaperProps={{
        sx: {
          width: '840px',
          overflowX: 'hidden',
          zIndex: 999999,
        },
      }}
    >
      <div className="send-invoice-drawer primary-font-regular">
        <SendInvoiceDrawerHeader
          invoice={invoice}
          onClose={onClose}
          fetchDownload={fetchDownload}
        />
        <SendInvoiceDrawerBody data={[]} invoice={invoice} />
        <SendInvoiceDrawerFooter
          sendInvoiceClick={sendInvoiceClick}
          onClose={onClose}
        />
      </div>
    </Drawer>
  );
};
