import React, { useEffect, useState } from 'react';
import {
  NetworkStatus,
  PaymentCard,
  CommonButton,
  BottomModal,
  SendInvoiceSuccessDrawer,
  FIELD_OPS_ROUTES,
} from '@zonofi/seller-hub';
import {
  useAppSelector,
  getSelectedItems,
  Payment,
  usePublishMessageMutation,
  PublishMessagePayload,
  getWorkspaceId,
  PaymentInvoiceMap,
  updateSendType,
  dispatch,
  clearSelectedItemsMap,
  clearSelectedItemIds,
} from '@zonofi/zono-money-store';
import { useNavigate } from 'react-router-dom';
import { ScreenWrapper } from '../layout';
import './daybook-screen-payment-selected.scss';
import { v4 as uuidv4 } from 'uuid';
import { MessageType } from '@zonofi/common';
import moment from 'moment';

const formatInvoices = (eachInvoice: PaymentInvoiceMap[]) => {
  if (!Array.isArray(eachInvoice) || eachInvoice.length === 0) return '';
  if (typeof eachInvoice?.[0] === 'string') {
    return eachInvoice.join(', ');
  } else if (typeof eachInvoice?.[0] === 'object') {
    return eachInvoice
      .map((eachObject) => eachObject?.docNumber)
      .filter(Boolean)
      .join(', ');
  }
  return '';
};

export const DaybookScreenPaymentSelected: React.FC = () => {
  const navigate = useNavigate();
  const selectedPayment = useAppSelector(getSelectedItems);
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);

  const [showSendSuccessModal, setShowSendSuccessModal] =
    useState<boolean>(false);

  const [publishMessage, sendpublishMessageRes] = usePublishMessageMutation();

  const onSendPress = async () => {
    const messageId = uuidv4() as string;
    const data = selectedPayment?.map((item) => ({
      amount: item?.amountPaid,
      invoiceRefCode: formatInvoices(item?.invoices),
      paymentDate: item?.paymentDate,
      paymentId: item?.id,
      paymentRefCode: item?.paymentRefCode,
      paymentType: item?.paymentMode,
    }));

    const payload: PublishMessagePayload = {
      sellerWorkspaceId,
      inviteIds: [selectedPayment?.[0]?.inviteId],
      message: {
        type: MessageType.PAYMENT_RECEIPT,
        _id: messageId,
        cAt: moment().valueOf().toString(),
        chnType: 'C',
        _v: 2,
        source: 'system',
        data: data,
      },
    };

    publishMessage(payload);
  };

  useEffect(() => {
    if (sendpublishMessageRes?.isSuccess) {
      setShowSendSuccessModal(true);
    }
  }, [sendpublishMessageRes]);

  return (
    <>
      <ScreenWrapper
        headerProps={{
          title: 'Send Payment',
          rightIcons: [
            {
              icon: <NetworkStatus />,
              allowCustomStyle: true,
            },
          ],
        }}
      >
        <div className="view-selected-payment">
          {selectedPayment?.map((payment: Payment) => {
            return <PaymentCard key={payment.id} item={payment} />;
          })}
        </div>
      </ScreenWrapper>
      {selectedPayment.length > 0 && (
        <div className="view-selected-payment-footer">
          <CommonButton
            text={'Send'}
            onPress={onSendPress}
            spinnerColor="white"
            buttonStyle="view-selected-payment-footer--button"
            spinnerSize={20}
            loading={sendpublishMessageRes?.isLoading}
          />
        </div>
      )}
      <BottomModal
        children={
          <SendInvoiceSuccessDrawer
            successDescription={`${selectedPayment?.length} Invoice${
              selectedPayment?.length > 1 ? 's have' : ' has'
            } been sent successfully`}
          />
        }
        isVisible={showSendSuccessModal}
        onLeftAction={() => {
          dispatch(updateSendType(''));
          setShowSendSuccessModal(false);
          dispatch(clearSelectedItemsMap());
          dispatch(clearSelectedItemIds());
          navigate(FIELD_OPS_ROUTES.PAYMENT);
        }}
        showHeader={false}
        showDivider={false}
      />
    </>
  );
};
