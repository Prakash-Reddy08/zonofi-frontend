import { Drawer } from '@mui/material';
import React from 'react';
import './send-invoice-drawer.scss';
import { SendInvoiceDrawerHeader } from './send-invoice-drawer-header';
import { SendInvoiceDrawerBody } from './send-invoice-drawer-body';
import { SendInvoiceDrawerFooter } from './send-invoice-drawer-footer';
import {
  ToastType,
  useSendInvoiceDrawer,
} from '../hooks/use-send-invoice-drawer';
import { Toast } from '@zonofi/shared';

interface SendInvoiceDrawerProps {
  drawerOpen: boolean;
  onClose: () => void;
  selectedInvoiceId: string;
  setToast: (val: { toastMessage: string; displayToast: boolean }) => void;
  toast: { toastMessage: string; displayToast: boolean };
}

export const SendInvoiceDrawer: React.FC<SendInvoiceDrawerProps> = ({
  drawerOpen,
  onClose,
  selectedInvoiceId,
  setToast,
  toast,
}) => {
  const {
    invoice,
    sendInvoiceClick,
    fetchDownload,
    toastMsg,
    setToastMsg,
    lineItems,
    isLoading,
  } = useSendInvoiceDrawer({
    invoiceId: selectedInvoiceId,
    drawerOpen: drawerOpen,
    onClose: onClose,
    setToast: setToast,
    toast: toast,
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
        <SendInvoiceDrawerBody
          data={lineItems}
          invoice={invoice}
          isLoading={isLoading}
        />
        <SendInvoiceDrawerFooter
          sendInvoiceClick={sendInvoiceClick}
          onClose={onClose}
        />
      </div>
      <Toast
        title={toastMsg.title}
        open={toastMsg.toast}
        description={toastMsg.msg}
        setToast={() => {
          setToastMsg({
            toast: false,
            msg: '',
            title: '',
            toastType: ToastType.SUCCESS,
          });
        }}
      />
    </Drawer>
  );
};
