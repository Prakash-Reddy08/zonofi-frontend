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
  const { openDrawer, invoice } = useSendInvoiceDrawer({
    invoiceId: selectedInvoiceId,
  });
  const dummyData = [
    {
      sNo: 1,
      skuCode: 'Code1',
      productTitle: 'Title1',
      orderedQty: 1,
      invoiceAmount: 1234,
    },
    {
      sNo: 2,
      skuCode: 'Code2',
      productTitle: 'Title2',
      orderedQty: 2,
      invoiceAmount: 1234,
    },
    {
      sNo: 3,
      skuCode: 'Code3',
      productTitle: 'Title3',
      orderedQty: 3,
      invoiceAmount: 1234,
    },
    {
      sNo: 4,
      skuCode: 'Code4',
      productTitle: 'Title4',
      orderedQty: 4,
      invoiceAmount: 1234,
    },
  ];
  return (
    <Drawer
      open={drawerOpen && openDrawer}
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
        <SendInvoiceDrawerHeader />
        <SendInvoiceDrawerBody data={dummyData} invoice={invoice} />
        <SendInvoiceDrawerFooter />
      </div>
    </Drawer>
  );
};
