import { useEffect, useMemo, useState } from 'react';
import {
  getPaymentCustomerInfo,
  getSellerWorkspaceId,
  useAppSelector,
  useLazyGetPaymentDetailsByIdQuery,
} from '@zonofi/zono-money-store';
import { useParams } from 'react-router-dom';
import { useMappedDetails } from './use-mapped-details';
import { PaymentDetailsState } from '../../types';

export function usePaymentDetails() {
  const { paymentId } = useParams();
  const paymentCustomerInfo = useAppSelector(getPaymentCustomerInfo);
  const sellerWorkspaceId = useAppSelector(getSellerWorkspaceId);

  const { detailsDataMapping } = useMappedDetails();
  const [getPaymentDetailsById, paymentDetailsByIdResponse] =
    useLazyGetPaymentDetailsByIdQuery();

  const [paymentCustInfo, setPaymentCustInfo] = useState({
    paymentRefCode: '',
    customerName: '',
    status: '',
  });
  const [mappedPaymentDetails, setMappedPaymentDetails] =
    useState<PaymentDetailsState>({
      paymentDetails: [],
      paymentMedia: [],
      paymentInvoice: [],
    });

  useEffect(() => {
    if (paymentCustomerInfo) {
      setPaymentCustInfo(paymentCustomerInfo);
    }
  }, [paymentCustomerInfo]);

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
      const { mappedDetails } = detailsDataMapping({
        paymentData: paymentDetailsByIdResponse.data,
      });

      setMappedPaymentDetails(mappedDetails);
    }
  }, [paymentDetailsByIdResponse]);

  const isPermittedToAcceptReject = useMemo(() => {
    return paymentDetailsByIdResponse.data?.status === 'SNT';
  }, [paymentDetailsByIdResponse.data?.status]);

  return {
    paymentCustInfo,
    mappedPaymentDetails,
    isPermittedToAcceptReject,
  };
}
