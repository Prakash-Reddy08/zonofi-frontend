import React from 'react';
import { DrawerWrapper } from '../../drawer-wrapper';
import {
  closeChatActionDrawer,
  dispatch,
  getChatActionDrawer,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ThemeContext, ToastType, TostMsg } from '@zonofi/shared';
import { PendingInvoiceList } from './pending-invoice-list';
import { Toast } from '@zonofi/seller-design-system';
import { DrawerHeader } from '../drawer-header';
import './send-payment.scss';

export const ChatActionReviewInvoiceDrawer: React.FC = () => {
  const { theme } = React.useContext(ThemeContext);

  const actionDrawer = useAppSelector(getChatActionDrawer);

  const [toastMsg, setToastMsg] = React.useState<TostMsg>({
    toast: false,
    toastType: ToastType.WARNING,
    title: '',
    msg: '',
  });

  const { open, suggestions } = actionDrawer;

  const onCloseActionDrawer = () => {
    dispatch(closeChatActionDrawer());
  };

  return (
    <DrawerWrapper open={open} onClose={onCloseActionDrawer}>
      <main className="send-payment chat-drawer-main">
        <DrawerHeader
          onCloseActionDrawer={onCloseActionDrawer}
          action={actionDrawer?.type || ''}
        />
        <div className="review-view">
          <div
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: 16,
              color: theme.text.primary,
              padding: 12,
            }}
          >
            Invoices sent for payment request
          </div>
          <div className="panel">
            <PendingInvoiceList
              invoiceIds={suggestions}
              isReview={true}
              setToastMsg={setToastMsg}
            />
          </div>
        </div>
      </main>
      <Toast
        open={toastMsg.toast}
        setToast={() =>
          setToastMsg({ ...toastMsg, title: '', msg: '', toast: false })
        }
        title={toastMsg.title}
        description={toastMsg.msg}
        toastType={toastMsg.toastType}
      />
    </DrawerWrapper>
  );
};
