import React, { useState } from 'react';
import {
  PaymentEditScreenContent,
  useInitializePaymentData,
  PaymentModeType,
  NetworkStatus,
} from '@zonofi/seller-hub';
import { useParams } from 'react-router-dom';
import {
  FileUploadOutput,
  PaymentDetailsMap,
  getPaymentCustomerInfo,
  useAppSelector,
} from '@zonofi/zono-money-store';

import { ScreenWrapper } from '../layout';
import { SelectInvoicesModal } from '../select-invoices';

export const DaybookScreenPaymentEdit: React.FC = () => {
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
          rightIcons: [
            {
              icon: <NetworkStatus />,
              allowCustomStyle: true,
            },
          ],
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
