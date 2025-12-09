import React, { useState } from 'react';
import './payment-edit-screen.scss';
import {
  PaymentEditScreenContent,
  PaymentModeType,
  useInitializePaymentData,
} from '@zonofi/seller-hub';
import { ScreenWrapper } from '../../layout';
import { useParams } from 'react-router-dom';
import {
  getPaymentCustomerInfo,
  PaymentDetailsMap,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { FileUploadOutput } from '@zonofi/common/types/interface';
import { SelectInvoicesModal } from '../select-invoices';

export const PaymentEditScreen: React.FC = () => {
  const { paymentId } = useParams();

  const paymentCustomerInfo = useAppSelector(getPaymentCustomerInfo);

  const [showInvoiceModal, setShowInvoiceModal] = useState<boolean>(false);
  const [paymentDetailsState, setPaymentDetails] = useState<PaymentDetailsMap>(
    {} as PaymentDetailsMap
  );
  const [uploadedMedia, setUploadedMedia] = useState<FileUploadOutput[]>([]);
  const [paymentState, setPaymentState] = useState<{
    paymentMode: PaymentModeType | null;
    paymentType: string;
  }>({
    paymentMode: null,
    paymentType: '',
  });

  const { handleBackState } = useInitializePaymentData({
    setPaymentDetails,
    setPaymentState,
    setUploadedMedia,
  });

  return (
    <>
      <ScreenWrapper
        headerProps={{
          title: paymentId ? 'Edit Payment Details' : 'Collect Payment',
          subtitle: paymentCustomerInfo?.customerName,
          leftIcon: {
            onPress: handleBackState,
          },
        }}
        disableScroll
      >
        <PaymentEditScreenContent
          showInvoiceModal={showInvoiceModal}
          setShowInvoiceModal={setShowInvoiceModal}
          paymentDetails={paymentDetailsState}
          setPaymentDetails={setPaymentDetails}
          uploadedMedia={uploadedMedia}
          setUploadedMedia={setUploadedMedia}
          paymentState={paymentState}
          setPaymentState={setPaymentState}
        />
      </ScreenWrapper>
      <SelectInvoicesModal
        open={showInvoiceModal}
        onClose={() => setShowInvoiceModal(false)}
      />
    </>
  );
};
