import { SignedUrlResponse } from '@zonofi/seller-rtk-store';
import React from 'react';
import { DrawerWrapper } from '../drawer-wrapper';
import { DrawerHeader } from '../drawer-header';
import './send-payment.scss';
import { SendPaymentRequest } from './send-request-payment';
import { PendingInvoiceList } from './pending-invoice-list';

import { Toast } from '@zonofi/seller-design-system';

import { MessageType } from '@zonofi/common';
import {
  customerDetails,
  useSendPaymentRequest,
} from './hooks/use-send-payment-request';

import { AddBankDetailsDrawer } from '@zonofi/seller-components';
import { Footer } from './footer';
import _ from 'lodash';
import { CustomHeader } from './custom-header';

interface ChatActionSendPaymentRequestProps {
  onPublishMessage: (
    type: MessageType,
    data: any,
    text?: string,
    isBot?: boolean,
    onSuccess?: () => void
  ) => void;
  fromInvoices_: boolean;
  multiSelection?: boolean;
  customerDetails?: customerDetails;
}

export const ChatActionSendPaymentRequest: React.FC<
  ChatActionSendPaymentRequestProps
> = ({ onPublishMessage, fromInvoices_, customerDetails, multiSelection }) => {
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
    theme,
    searchKey,
    onContinue,
    onCloseActionDrawer,
    actionDrawer,
    selectedBank,
    setSelectedBank,
    selectedUPI,
    setSelectedUPI,
    isDrawerOpen,
    closeDrawer,
    getAccountsDetails,
    upiActions,
    bankActions,
    onOpenDrawer,
    onSendPaymentRequest,
    buttonDisabled,
    selectedInvoices,
    setSelectedInvoices,
    fromInvoices,
    setFromInvoices,
    editDetails,
    getAccountsLoading,
  } = useSendPaymentRequest({
    onPublishMessage,
    fromInvoices_,
    customerDetails,
    multiSelection,
  });

  return (
    <DrawerWrapper open={open} onClose={onCloseActionDrawer}>
      <main className="send-payment chat-drawer-main">
        {multiSelection ? (
          <CustomHeader
            onCloseActionDrawer={() => {
              onCloseActionDrawer();
              setAmountValue('');
              setNote('');
            }}
            onOpenDrawer={onOpenDrawer}
          />
        ) : (
          <DrawerHeader
            onCloseActionDrawer={() => {
              onCloseActionDrawer();
              setAmountValue('');
              setNote('');
            }}
            action={'Send Payment request to'}
            tab={tab}
            setTab={setTab}
            tabs={tabs}
            showTabs={fromInvoices_ ? false : !fromInvoices}
            showBackIcon={fromInvoices_ ? false : fromInvoices}
            customerName={customerDetails?.customerName}
            onGoback={() => {
              setFromInvoices(false);
              setAmountValue('');
              setNote('');
            }}
          />
        )}

        <div
          className="accordion-list"
          style={
            tab === 1 && !fromInvoices ? { flex: 'none', height: '76vh' } : {}
          }
        >
          {tab === 0 || fromInvoices ? (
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
              invoiceCount={selectedInvoices?.length}
              upiActions={upiActions}
              bankActions={bankActions}
              onOpenDrawer={onOpenDrawer}
              getAccountsLoading={getAccountsLoading}
              multiSelection={multiSelection}
            />
          ) : null}
          {tab === 1 && !fromInvoices && (
            <PendingInvoiceList
              onContinue={onContinue}
              searchKey={searchKey}
              setToastMsg={setToastMsg}
              selectedInvoices={selectedInvoices}
              setSelectedInvoices={setSelectedInvoices}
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
      {isDrawerOpen && (
        <AddBankDetailsDrawer
          open={isDrawerOpen}
          closeDrawer={closeDrawer}
          companyName={''}
          onSubmit={getAccountsDetails}
          editDetails={editDetails}
        />
      )}
      <Footer
        selectedIds={selectedInvoices?.map((x) => x?.id)}
        clearSelection={() => {
          setSelectedInvoices([]);
        }}
        tab={tab}
        showBackIcon={!fromInvoices_}
        fromInvoices={fromInvoices || fromInvoices_}
        onSendPaymentRequest={onSendPaymentRequest}
        buttonDisabled={buttonDisabled}
        upiCount={!_.isEmpty(selectedUPI) ? 1 : 0}
        bankAccountCount={!_.isEmpty(selectedBank) ? 1 : 0}
        setFromInvoices={(val) => {
          setFromInvoices(val);
          if (val) {
            const values = selectedInvoices?.map(
              (x) => x?.invoiceAmount - x?.paidAmount
            );
            const amount = values?.reduce((acc, curr) => acc + curr, 0);
            setAmountValue(amount?.toString());
          } else {
            setAmountValue('');
            setNote('');
          }
        }}
      />
    </DrawerWrapper>
  );
};
