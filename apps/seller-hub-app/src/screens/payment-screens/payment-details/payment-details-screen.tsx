import React, { useEffect, useState } from 'react';
import './payment-details-screen.scss';
import {
  PaymentDetailsState,
  SVGS,
  usePaymentDetails,
  View,
} from '@zonofi/seller-hub';
import { ScreenWrapper } from '../../../layout';
import { useNavigate, useParams } from 'react-router-dom';
import {
  getSellerWorkspaceId,
  useAppSelector,
  useLazyGetPaymentDetailsByIdQuery,
} from '@zonofi/zono-money-store';

export const PaymentDetailsScreen: React.FC = () => {
  const navigate = useNavigate();
  const { paymentId } = useParams();

  const [paymentDetails, setPaymentDetails] = useState<PaymentDetailsState>({
    paymentDetails: [],
    paymentMedia: [],
    paymentInvoice: [],
  });
  const [paymentType, setPaymentType] = useState<string>('');

  const sellerWorkspaceId = useAppSelector(getSellerWorkspaceId);

  const { paymentDetailsDataMapping } = usePaymentDetails();
  const [getPaymentDetailsById, paymentDetailsByIdResponse] =
    useLazyGetPaymentDetailsByIdQuery();

  useEffect(() => {
    if (paymentId) {
      getPaymentDetailsById({
        paymentId,
        includeSettlement: true,
        workspaceId: sellerWorkspaceId,
        sellerWorkspaceId,
      });
    }
  }, [paymentId]);

  useEffect(() => {
    if (
      paymentDetailsByIdResponse.isSuccess &&
      paymentDetailsByIdResponse.data
    ) {
      const { mappedPaymentDetails, paymentType } = paymentDetailsDataMapping({
        paymentData: paymentDetailsByIdResponse.data,
      });

      setPaymentDetails(mappedPaymentDetails);
      setPaymentType(paymentType);
    }
  }, [paymentDetailsByIdResponse]);

  console.log('paymentDetails-==-=--=<>>>', paymentDetails);
  return (
    <ScreenWrapper
      headerProps={{
        title: 'Payment Details',
        onLeftPress: () => navigate(-1),
        leftIcon: SVGS.BackArrow,
      }}
    >
      <View></View>
    </ScreenWrapper>
  );
};
