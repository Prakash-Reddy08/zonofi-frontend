import {
  getChatActionDrawer,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useLazyGetIndividualPaymentsQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect, useState } from 'react';
import { ReviewAcceptFormData } from './interface';

export const useReviewAndAcceptPaymentDrawer = () => {
  const { open, type } = useAppSelector(getChatActionDrawer);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [formData, setFormData] = useState<ReviewAcceptFormData>({
    id: '',
    createdDate: '',
    updatedDate: '',
    sellerWorkspaceId: '',
    buyerWorkspaceId: '',
    inviteId: '',
    paymentDate: '',
    amountPaid: 0,
    allocatedAmount: 0,
    currencyCode: '',
    status: '',
    subStatus: '',
    paymentType: '',
    paymentMode: '',
    paymentProvider: '',
    proofOfPayment: '',
    approvedBy: '',
    createdBy: '',
    paymentRefCode: '',
    instrumentNumber: '',
    instrumentDate: '',
    bankName: '',
    bankAccountNumber: '',
    bankReference: '',
    channel: '',
    cardNumber: '',
    cardNetwork: '',
    cardType: '',
    bankCode: '',
    upiId: '',
    narration: '',
    source: '',
    isAllocated: false,
    teamMemberId: '',
    paymentInvoiceMap: [],
    paymentSettleMent: null,
    teamMemberName: '',
    statusCode: 0,
    responseStatus: '',
    clearingDate: '',
  });

  const [getPaymentDetailsAPI, getPaymentDetailsAPIResponse] =
    useLazyGetIndividualPaymentsQuery();

  useEffect(() => {
    if (open) {
      getPaymentDetailsAPI({
        paymentId: '',
        includeSettlement: true,
        workspaceId: selectedPrincipal.customerId,
        sellerWorkspaceId: selectedPrincipal?.sellerId,
      });
    }
  }, [open]);

  useEffect(() => {
    if (getPaymentDetailsAPIResponse?.isSuccess) {
      setFormData((prevState) => {
        return {
          ...prevState,
          ...getPaymentDetailsAPIResponse?.data,
        };
      });
    }
  }, [getPaymentDetailsAPIResponse]);

  return {
    formData,
    isLoading:
      getPaymentDetailsAPIResponse?.isLoading ||
      getPaymentDetailsAPIResponse?.isFetching,
  };
};
