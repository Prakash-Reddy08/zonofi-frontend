import {
  addQRImage,
  CustomersEntity,
  getCustomerInvite,
  getSelectedCustomerInfo,
  getTeamMember,
  getUnpaidInvoiceItemArray,
  selectUnpaidInvoiceItems,
  showToast,
  store,
  UnpaidInvoiceItem,
  useCreatePaymentWithOutTokenMutation,
  useLazyGetBankAccountsQuery,
  useLazyGetPaymentQuery,
  useLazyGetWorkSpaceDetailsByIdQuery
} from '@zonofi/store';
import _, { StringNullableChain } from 'lodash';
import React from 'react';
import { useDispatch } from 'react-redux';
import { areNil } from '../assits/functions';
import Strings from '../constants/strings';
import {
  ErrorVariants,
  PaymentMode,
  PaymentProvider,
  PaymentRequestStatusEnum
} from '../types/enum';
import { useAppSelector } from './useReduxHooks';

interface TransactionConfig {
  paymentMode: PaymentMode;
  cardNetwork?: string;
  cardNumber?: string;
}

export const useGetTransactionDetails = (
  navigate: (param: string) => void,
  paymentRequestId: string
) => {
  const dispatch = useDispatch();
  const customerInfo = getSelectedCustomerInfo(store.getState());
  const [fetchPaymentDetails, paymentDetailsResponse] =
    useLazyGetPaymentQuery();
  const [fetchSellerData, sellerDataResponse] =
    useLazyGetWorkSpaceDetailsByIdQuery();
  const [fetchBuyerData, buyerDataResponse] =
    useLazyGetWorkSpaceDetailsByIdQuery();
  const [getSellerBankAccount, sellerBankAccountResponse] =
    useLazyGetBankAccountsQuery();

  const getSellerData = (customerInfo: CustomersEntity) => {
    if (!areNil([customerInfo, customerInfo?.sellerWorkspaceId])) {
      fetchSellerData(customerInfo?.sellerWorkspaceId);
      getSellerBankAccount({
        id: customerInfo?.sellerWorkspaceId,
        isUsedForCashBack: false
      });
    }
  };

  const getBuyerData = (customerInfo: CustomersEntity) => {
    if (
      !areNil([
        customerInfo,
        customerInfo?.lastPayment,
        customerInfo?.lastPayment?.buyerWorkspaceId
      ])
    ) {
      fetchBuyerData(customerInfo?.lastPayment?.buyerWorkspaceId);
    }
  };

  const getTransactionDetails = (id: string | undefined) => {
    if (id) {
      fetchPaymentDetails(id);
    }
  };

  const getPaymentDetails = () => {
    if (
      areNil([
        paymentDetailsResponse.data,
        paymentDetailsResponse.data?.paymentMode
      ])
    ) {
      const paymentMode = paymentDetailsResponse.data?.paymentMode;
      switch (paymentMode?.toLocaleLowerCase()) {
        case PaymentMode.credit_card:
          const cardDetails =
            paymentDetailsResponse?.data?.paymentResponse.data?.payment
              ?.payment_method.card;
          const config: TransactionConfig = {
            cardNetwork: cardDetails?.card_network,
            cardNumber: cardDetails?.card_number,
            paymentMode: PaymentMode.credit_card
          };
          return config;
        case PaymentMode.net_banking:
          const netbankDetails =
            paymentDetails?.paymentResponse.data?.payment?.payment_method
              .netbanking;
          paymentDetailsResponse = `Net banking - ${netbankDetails?.netbanking_bank_name} (Code - ${netbankDetails?.netbanking_bank_code})`;
          break;
        case PaymentMode.upi:
          const upiDetails =
            paymentDetails?.paymentResponse.data?.payment?.payment_method.upi;
          //@ts-ignore
          paymentDetailsResponse = `UPI - ${
            upiDetails?.upi_id || paymentDetails?.paymentResponse?.remitterVpa
          }`;
          break;
        default:
          const walletDetails =
            paymentDetails?.paymentResponse.data?.payment?.payment_method
              .wallet;
          paymentDetailsResponse = walletDetails
            ? `Wallet - ${walletDetails?.wallet_name}`
            : '';
          break;
      }
      return paymentDetailsResponse;
    }
  };

  return {
    isPaymentLoading: paymentDetailsResponse.isFetching,
    isBuyerLoading: buyerDataResponse.isFetching,
    isSellerLoading: sellerDataResponse.isFetching,
    getBuyerData,
    getSellerData,
    getTransactionDetails
  };
};
