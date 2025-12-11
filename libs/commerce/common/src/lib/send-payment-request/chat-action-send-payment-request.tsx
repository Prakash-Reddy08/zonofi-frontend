import {
  getSelectedCustomerDetails,
  SignedUrlResponse,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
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

import { AddBankDetailsDrawer } from '@zonofi/bank-details-stack';
import { Footer } from './footer';
import _ from 'lodash';
import { SendPaymentHeader } from './send-payment-header';
import { Modal, colors, globalStyles } from '@zonofi/shared';
import { GetString } from '@zonofi/zo-components';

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
  isWindowComponent?: boolean;
  publishToBotRes?: { isLoading: boolean };
}

export const ChatActionSendPaymentRequest: React.FC<
  ChatActionSendPaymentRequestProps
> = ({
  onPublishMessage,
  fromInvoices_,
  customerDetails,
  multiSelection,
  isWindowComponent = false,
  publishToBotRes,
}) => {
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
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
    onOpenDrawer,
    onSendPaymentRequest,
    buttonDisabled,
    selectedInvoices,
    setSelectedInvoices,
    fromInvoices,
    setFromInvoices,
    editDetails,
    getAccountsLoading,
    openQrCodeModal,
    setOpenQrCodeModal,
    selectedQrDetails,
  } = useSendPaymentRequest({
    onPublishMessage,
    fromInvoices_,
    customerDetails,
    multiSelection,
  });

  const mainComponent = (
    <>
      <main
        className="send-payment chat-drawer-main"
        style={{ height: 'auto' }}
      >
        {multiSelection ? (
          <SendPaymentHeader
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
            action={'Send Payment request'}
            tab={tab}
            setTab={setTab}
            tabs={tabs}
            showTabs={fromInvoices_ ? false : !fromInvoices}
            showBackIcon={fromInvoices_ ? false : fromInvoices}
            customerName={
              selectedCustomer?.name ?? customerDetails?.customerName
            }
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
            tab === 1 && !fromInvoices
              ? { flex: 'none', height: '69vh', backgroundColor: '#FFF' }
              : {}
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
        isLoading={publishToBotRes?.isLoading}
        bankAccountCount={!_.isEmpty(selectedBank) ? 1 : 0}
        setFromInvoices={(val) => {
          setFromInvoices(val);
          console.log('val: ', val);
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
      <Modal
        open={openQrCodeModal}
        onClickClose={() => {
          setOpenQrCodeModal(false);
        }}
        modalContent={
          <div>
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexColumn,
                width: '100%',
              }}
            >
              <div
                style={{
                  ...theme.fontConfig.semiBold,
                  color: 'rgb(71, 85, 105)',
                  ...globalStyles.font18,
                  alignSelf: 'center',
                  zIndex: 10,
                  cursor: 'default',
                }}
              >
                {selectedQrDetails?.upiName}
              </div>
            </div>

            <img
              src={selectedQrDetails?.qrCodeUrl}
              style={{
                position: 'relative',
                marginTop: 30,
                overflow: 'hidden',
                height: '40vh',
                borderRadius: 12,
              }}
            />

            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenterJcCenter,
                ...globalStyles.mT20,
              }}
            >
              <div
                style={{
                  width: '48%',
                  border: `1px dashed ${colors.steelBlue.color}`,
                  ...globalStyles.pT12,
                  ...globalStyles.pB12,
                  ...globalStyles.borderRd6,
                  ...globalStyles.mR10,
                  ...globalStyles.displayFlex,
                  ...globalStyles.flexRowJcCenter,
                  cursor: 'pointer',
                }}
                onClick={() => {
                  setOpenQrCodeModal(false);
                }}
              >
                <GetString
                  text="Cancel"
                  fontStyle="bold"
                  fontSize="16px"
                  fontColor={colors.steelBlue.color}
                />
              </div>
              <div
                style={{
                  width: '48%',
                  ...globalStyles.pT12,
                  ...globalStyles.pB12,
                  ...globalStyles.borderRd6,
                  ...globalStyles.displayFlex,
                  ...globalStyles.flexRowJcCenter,
                  cursor: 'pointer',
                  background: `linear-gradient(90deg, ${Object.values(theme.gradientButton)})`,
                }}
                onClick={() => {}}
              >
                <GetString
                  text="Download"
                  fontStyle="bold"
                  fontSize="16px"
                  fontColor="#fff"
                />
              </div>
            </div>
          </div>
        }
        customModalStyle={{
          width: '48%',
          height: '65%',
          borderRadius: 16,
          minWidth: 480,
          minHeight: 440,
          padding: 50,
          paddingRight: 70,
          paddingLeft: 70,
        }}
        customModalCloseButtonStyle={{
          color: '#9295A5',
        }}
      />
    </>
  );

  const windowComponent = (mainComponent: any) => {
    return mainComponent;
  };

  const drawerComponent = (mainComponent: any) => {
    return (
      <DrawerWrapper open={open} onClose={onCloseActionDrawer}>
        {mainComponent}
      </DrawerWrapper>
    );
  };

  if (isWindowComponent) {
    return windowComponent(mainComponent);
  }
  return drawerComponent(mainComponent);
};
