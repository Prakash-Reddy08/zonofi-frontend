import {
  CustomersEntity,
  getSelectedCustomerInfo,
  store,
  useLazyGetBankAccountsQuery,
  useLazyGetPaymentQuery,
  useLazyGetWorkSpaceDetailsByIdQuery
} from '@zonofi/store';
import _ from 'lodash';
import React from 'react';
import { useDispatch } from 'react-redux';
import { areNil } from '../assits/functions';
import { PaymentMode } from '../types/enum';

interface TransactionConfig {
  paymentMode: PaymentMode;
  cardNetwork?: string;
  cardNumber?: string;
  transactionId?: string;
  paymentId?: string;
  netbankName?: string;
  netbankCode?: string;
  upi?: string;
  walletName?: string;
  customerName?: string;
}

export const useGetTransactionDetails = (navigate: (param: string) => void) => {
  const dispatch = useDispatch();
  const customerInfo = getSelectedCustomerInfo(store.getState());
  const [fetchPaymentDetails, paymentDetailsResponse] =
    useLazyGetPaymentQuery();
  const [fetchSellerData, sellerDataResponse] =
    useLazyGetWorkSpaceDetailsByIdQuery();
  const [fetchBuyerData, buyerDataResponse] =
    useLazyGetWorkSpaceDetailsByIdQuery();
  const [fetchSellerBankAccount, sellerBankAccountResponse] =
    useLazyGetBankAccountsQuery();

  const getSellerDataAPI = (customerInfo: CustomersEntity) => {
    if (!areNil([customerInfo, customerInfo?.sellerWorkspaceId])) {
      fetchSellerData(customerInfo?.sellerWorkspaceId);
      fetchSellerBankAccount({
        id: customerInfo?.sellerWorkspaceId,
        isUsedForCashBack: false
      });
    }
  };

  const getBuyerDataAPI = (customerInfo: CustomersEntity) => {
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

  const getTransactionDetailsAPI = (id: string | undefined) => {
    if (id) {
      fetchPaymentDetails(id);
    }
  };

  const getPaymentDetails = () => {
    let config: TransactionConfig = {
      paymentMode: PaymentMode.none
    };
    if (
      !areNil([
        paymentDetailsResponse.data,
        paymentDetailsResponse.data?.paymentMode
      ])
    ) {
      const paymentMode = paymentDetailsResponse.data?.paymentMode;
      const transactionID =
        paymentDetailsResponse.data?.paymentTransaction.bankReference;
      const paymentID =
        paymentDetailsResponse.data?.paymentTransaction.paymentRefCode;

      switch (paymentMode?.toLocaleLowerCase()) {
        case PaymentMode.credit_card:
          const cardDetails =
            paymentDetailsResponse?.data?.paymentResponse.data?.payment
              ?.payment_method.card;
          config = {
            cardNetwork: cardDetails?.card_network,
            cardNumber: cardDetails?.card_number,
            paymentMode: PaymentMode.credit_card,
            paymentId: paymentID,
            transactionId: transactionID
          };
          return config;
        case PaymentMode.net_banking:
          const netbankDetails =
            paymentDetailsResponse?.data?.paymentResponse.data?.payment
              ?.payment_method.netbanking;
          config = {
            paymentMode: PaymentMode.net_banking,
            netbankCode: netbankDetails?.netbanking_bank_code,
            netbankName: netbankDetails?.netbanking_bank_name
          };
          return config;
        case PaymentMode.upi:
          const upiDetails =
            paymentDetailsResponse?.data?.paymentResponse.data?.payment
              ?.payment_method.upi;
          config = {
            upi:
              upiDetails?.upi_id ||
              paymentDetailsResponse?.data?.paymentResponse?.remitterVpa,
            paymentMode: PaymentMode.upi
          };
          return config;
        case PaymentMode.wallet:
          config = {
            walletName: 'walletDetails?.wallet_name',
            paymentMode: PaymentMode.wallet
          };
          return config;
        default:
          config = {
            customerName: buyerDataResponse?.data?.spaceName ?? '',
            paymentMode: PaymentMode.none,
            paymentId: paymentID,
            transactionId: transactionID
          };
          return config;
      }
    } else {
      return config;
    }
  };

  const getSellerBankAccount = () => {
    if (
      !areNil([
        sellerBankAccountResponse?.data,
        sellerBankAccountResponse?.data?.bankAccounts[0],
        sellerDataResponse.data
      ])
    ) {
      return {
        sellerName:
          sellerDataResponse?.data?.businessDetails?.companyName ||
          sellerDataResponse?.data?.spaceName,
        bankAccountNumber:
          sellerBankAccountResponse?.data?.bankAccounts[0].accountNumber ??
          undefined,
        bankMICR:
          sellerBankAccountResponse?.data?.bankAccounts[0].micr ?? undefined
      };
    } else {
      return {
        sellerName: undefined,
        bankAccountNumber: undefined,
        bankMICR: undefined
      };
    }
  };

  return {
    isPaymentLoading: paymentDetailsResponse.isFetching,
    isBuyerLoading: buyerDataResponse.isFetching,
    isSellerLoading: sellerDataResponse.isFetching,
    getBuyerDataAPI,
    getSellerDataAPI,
    getTransactionDetailsAPI,
    getPaymentDetails,
    getSellerBankAccount
  };
};
