import { SignedUrlResponse } from '@zonofi/seller-rtk-store';
import React from 'react';
import { DrawerWrapper } from '../drawer-wrapper';
import { DrawerHeader } from '../drawer-header';
import './send-payment.scss';

import Icon from 'react-native-easy-icon';
import { SendPaymentRequest } from './send-request-payment';
import { PendingInvoiceList } from './pending-invoice-list';

import { Toast } from '@zonofi/seller-design-system';

import { MessageType } from '@zonofi/common';
import { useSendPaymentRequest } from './hooks/use-send-payment-request';
import { SHARED_SVGS, globalStyles } from '@zonofi/shared';
import { GetString } from '@zonofi/zo-components';

interface ChatActionSendPaymentRequestProps {
  onPublishMessage: (
    type: MessageType,
    data: any,
    text?: string,
    isBot?: boolean,
    onSuccess?: () => void
  ) => void;
}

type ImageSelection = SignedUrlResponse & { id: string };

export const ChatActionSendPaymentRequest: React.FC<
  ChatActionSendPaymentRequestProps
> = ({ onPublishMessage }) => {
  const {
    upiAccounts,
    bankAccounts,
    amountValue,
    setAmountValue,
    note,
    setNote,
    toastMsg,
    setToastMsg,
    open,
    tab,
    setTab,
    tabs,
    openCard,
    setOpenCard,
    currentChannel,
    isIssue,
    theme,
    searchKey,
    setSearchKey,
    onContinue,
    publishMessage,
    onCloseActionDrawer,
    actionDrawer,
    mode,
    onBack,
    selectedBank,
    setSelectedBank,
    selectedUPI,
    setSelectedUPI,
  } = useSendPaymentRequest({ onPublishMessage });

  return (
    <DrawerWrapper open={open} onClose={onCloseActionDrawer}>
      <main className="send-payment chat-drawer-main">
        <DrawerHeader
          onCloseActionDrawer={onCloseActionDrawer}
          action={actionDrawer?.type || ''}
          tab={tab}
          setTab={setTab}
          tabs={tabs}
        />

        <div className="accordion-list">
          {tab === 0 && (
            <SendPaymentRequest
              amountValue={amountValue}
              setAmountValue={setAmountValue}
              note={note}
              setNote={setNote}
              setToastMsg={setToastMsg}
              theme={theme}
              selectedBank={selectedBank}
              setSelectedBank={setSelectedBank}
              selectedUPI={selectedUPI}
              setSelectedUPI={setSelectedUPI}
              upiAccounts={upiAccounts}
              bankAccounts={bankAccounts}
              invoiceCount={mode.invoices.length}
            />
          )}
          {tab === 1 && (
            <PendingInvoiceList
              onContinue={onContinue}
              searchKey={searchKey}
              setToastMsg={setToastMsg}
            />
          )}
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
