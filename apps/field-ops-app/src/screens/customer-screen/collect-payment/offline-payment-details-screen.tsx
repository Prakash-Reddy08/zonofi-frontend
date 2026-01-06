import React, { useEffect, useMemo, useState } from 'react';
import {
  clearOfflinePaymentDetails,
  dispatch,
  FileUploadOutput,
  getOfflinePaymentDetails,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { ScreenWrapper } from '../../layout';
import {
  ActionListView,
  BottomModal,
  mapOfflinePaymentDetails,
  NetworkStatus,
  PaymentDetailsCard,
  PaymentInvoiceCard,
  PaymentMediaCard,
  SVGS,
} from '@zonofi/seller-hub';
import './offline-payment-details.scss';
import { isEmpty } from 'lodash';

export const OfflinePaymentDetailsScreen: React.FC = () => {
  const [isThreeDotPress, setIsThreeDotPress] = useState(false);
  const [showImage, setShowImage] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState<FileUploadOutput>();

  const paymentDetails = useAppSelector(getOfflinePaymentDetails);
  const paymentDetailsList = useMemo(
    () => mapOfflinePaymentDetails(paymentDetails?.data),
    [paymentDetails?.data]
  );

  useEffect(() => {
    return () => {
      dispatch(clearOfflinePaymentDetails());
    };
  }, []);

  const mediaAction = [
    {
      icon: SVGS.ViewImage,
      text: 'View Image',
      textClass: 'text-black',
      onPress: () => setShowImage(true),
    },
  ];

  return (
    <>
      <ScreenWrapper
        headerProps={{
          title: 'Payment Details',
          rightIcons: [
            {
              icon: <NetworkStatus />,
              allowCustomStyle: true,
            },
          ],
        }}
      >
        <div className="offline-payment-details-container">
          {!isEmpty(paymentDetails?.media) && (
            <PaymentMediaCard
              mediaFile={paymentDetails?.media}
              onThreeDotPress={(item) => {
                setIsThreeDotPress(true);
                setShowImage(false);
                setSelectedMedia(item);
              }}
            />
          )}

          {!isEmpty(paymentDetailsList) && (
            <PaymentDetailsCard paymentDetails={paymentDetailsList} />
          )}

          {!isEmpty(paymentDetails?.selectedInvoices) && (
            <PaymentInvoiceCard
              paymentInvoice={paymentDetails?.selectedInvoices}
            />
          )}
        </div>
      </ScreenWrapper>
      <BottomModal
        isVisible={isThreeDotPress}
        title="Actions"
        leftText="Close"
        rightText="Cancel"
        onLeftAction={() => setIsThreeDotPress(false)}
        onRightAction={() => setIsThreeDotPress(false)}
        modalChildrenStyles={{ backgroundColor: '#f0f0f0' }}
        showDivider
      >
        <ActionListView
          actions={mediaAction}
          shouldShowImage={showImage}
          imageSrc={selectedMedia?.uri as string}
        />
      </BottomModal>
    </>
  );
};
