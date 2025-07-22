import { useEffect, useMemo, useState } from 'react';
import {
  ConfirmPaymentTransactionRequest,
  dispatch,
  ErrorVariants,
  getPaymentCustomerInfo,
  getSellerWorkspaceId,
  showToast,
  useAppSelector,
  useConfirmPaymentTransactionMutation,
  useLazyGetPaymentDetailsByIdQuery,
} from '@zonofi/zono-money-store';
import { useParams } from 'react-router-dom';
import { useMappedDetails } from './use-mapped-details';
import { PaymentDetailsState } from '../../types';
import { convertToISTDateTime } from '../helper';
import { PaymentStatusEnum } from '../../constants';

export function usePaymentDetails() {
  const { paymentId } = useParams();
  const paymentCustomerInfo = useAppSelector(getPaymentCustomerInfo);
  const sellerWorkspaceId = useAppSelector(getSellerWorkspaceId);

  const { detailsDataMapping } = useMappedDetails();
  const [getPaymentDetailsById, paymentDetailsByIdResponse] =
    useLazyGetPaymentDetailsByIdQuery();
  const [confirmPaymentTransactionAPI, confirmPaymentTransactionAPIResponse] =
    useConfirmPaymentTransactionMutation();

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
    return (
      paymentDetailsByIdResponse.data?.status !== PaymentStatusEnum.CONFIRMED
    );
  }, [paymentDetailsByIdResponse.data?.status]);

  const createPaymentPayload = (paymentDetails: Record<string, string>) => {
    const paymentDate = convertToISTDateTime(
      paymentDetails.paymentDate ?? '',
      paymentDetails.paymentTime ?? ''
    );

    const {
      inviteId,
      createdBy,
      amountPaid,
      paymentMode,
      bankReference,
      paymentRefCode,
      bankName,
      bankAccountNumber,
      upiId,
      paymentType,
      narration,
    } = paymentDetailsByIdResponse?.data || {};

    return {
      sellerWorkspaceId,
      buyerWorkspaceId: '',
      inviteId,
      createdBy,
      paymentDate,
      amountPaid,
      currencyCode: 'INR',
      paymentMode,
      bankReference,
      paymentRefCode,
      bankName,
      bankAccountNumber,
      upiId,
      paymentType,
      narration,
      doctype: 'PYMNT',
      invoices: [],
    };
  };

  const onAcceptPress = () => {
    const paymentDetailsArray = mappedPaymentDetails.paymentDetails;
    if (!paymentDetailsArray || paymentDetailsArray.length === 0) return;
    const paymentDetailsMap = paymentDetailsArray.reduce(
      (acc, { key, value }) => {
        acc[key] = value ?? '';
        return acc;
      },
      {} as Record<string, string>
    );

    const payload = createPaymentPayload(paymentDetailsMap);
    confirmPaymentTransactionAPI(payload as ConfirmPaymentTransactionRequest);
  };

  useEffect(() => {
    if (confirmPaymentTransactionAPIResponse.isSuccess) {
      // navigate(-1);
    } else if (confirmPaymentTransactionAPIResponse.isError) {
      dispatch(
        showToast({
          message: 'Something went wrong',
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'ERROR',
        })
      );
    }
  }, [confirmPaymentTransactionAPIResponse]);

  const onRejectPress = () => {};

  return {
    paymentCustInfo,
    mappedPaymentDetails,
    isPermittedToAcceptReject,
    onAcceptPress,
    onRejectPress,
    acceptLoader: confirmPaymentTransactionAPIResponse?.isLoading,
  };
}
