import {
  getCustomerInvoiceItemData,
  getPaymentMode,
  useLazyGetBankAccountsQuery,
  useLazyGetOfflinePaymentDetailsQuery,
  useLazyGetPaymentQuery,
  useLazyGetWorkSpaceDetailsByIdQuery,
  PaymentMode as Mode,
  Customer,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { areNil } from '@zonofi/shared';

enum PaymentMode {
  credit_card = 'credit_card',
  net_banking = 'net_banking',
  upi = 'upi',
  wallet = 'wallet',
  none = 'none',
  cash = 'cash',
  cheque = 'chq',
  CHEQUE = 'Cheque',
}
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
  paymentDate?: string;
}
export const useGetTransactionDetails = (navigate: (param: string) => void) => {
  const customerInfo = useAppSelector(getCustomerInvoiceItemData);
  const [fetchPaymentDetails, paymentDetailsResponse] =
    useLazyGetPaymentQuery();
  const [fetchSellerData, sellerDataResponse] =
    useLazyGetWorkSpaceDetailsByIdQuery();
  const [fetchSellerBankAccount, sellerBankAccountResponse] =
    useLazyGetBankAccountsQuery();
  const [fetchOfflinePaymentDetails, offlinePaymentDetailsResponse] =
    useLazyGetOfflinePaymentDetailsQuery();
  const paymentMode = useAppSelector(getPaymentMode);
  const getSellerDataAPI = (customerInfo: Customer) => {
    if (!areNil([customerInfo, customerInfo?.sellerWorkspaceId])) {
      fetchSellerData(customerInfo?.sellerWorkspaceId);
      fetchSellerBankAccount({
        id: customerInfo?.sellerWorkspaceId,
        isUsedForCashBack: false,
      });
    }
  };
  const getTransactionDetailsAPI = (id: string) => {
    if (paymentMode === Mode.ONLINE) {
      fetchPaymentDetails(id);
    } else {
      fetchOfflinePaymentDetails(id);
    }
  };
  const getPaymentDetails = () => {
    let config: TransactionConfig = {
      paymentMode: PaymentMode.none,
      customerName: customerInfo?.companyName ?? '',
    };
    if (paymentMode === Mode.ONLINE) {
      if (
        !areNil([
          paymentDetailsResponse,
          paymentDetailsResponse.data,
          paymentDetailsResponse.data?.paymentMode,
        ])
      ) {
        const paymentMode = paymentDetailsResponse?.data?.paymentMode
          ? paymentDetailsResponse?.data?.paymentMode
          : PaymentMode.none;
        const transactionID =
          paymentDetailsResponse?.data?.paymentTransaction?.bankReference;
        const paymentID =
          paymentDetailsResponse?.data?.paymentTransaction?.paymentRefCode;
        const paymentDate =
          paymentDetailsResponse?.data?.paymentTransaction?.paymentDate;
        switch (paymentMode?.toLocaleLowerCase()) {
          case PaymentMode.credit_card: {
            const cardDetails =
              paymentDetailsResponse?.data?.paymentResponse?.data?.payment
                ?.payment_method.card;
            config = {
              cardNetwork: cardDetails?.card_network,
              cardNumber: cardDetails?.card_number,
              paymentMode: PaymentMode.credit_card,
              paymentId: paymentID,
              transactionId: transactionID,
              paymentDate: paymentDate,
              customerName: customerInfo?.companyName ?? '',
            };
            return config;
          }
          case PaymentMode.net_banking: {
            const netbankDetails =
              paymentDetailsResponse?.data?.paymentResponse?.data?.payment
                ?.payment_method.netbanking;
            config = {
              paymentMode: PaymentMode.net_banking,
              netbankCode: netbankDetails?.netbanking_bank_code,
              netbankName: netbankDetails?.netbanking_bank_name,
              paymentDate: paymentDate,
              customerName: customerInfo?.companyName ?? '',
            };
            return config;
          }
          case PaymentMode.upi: {
            const upiDetails =
              paymentDetailsResponse?.data?.paymentResponse.data?.payment
                ?.payment_method.upi;
            config = {
              upi:
                upiDetails?.upi_id ||
                paymentDetailsResponse?.data?.paymentResponse?.remitterVpa,
              paymentMode: PaymentMode.upi,
              transactionId: transactionID,
              paymentId: paymentID,
              paymentDate: paymentDate,
              customerName: customerInfo?.companyName ?? '',
            };
            return config;
          }
          case PaymentMode.wallet:
            config = {
              walletName: 'walletDetails?.wallet_name',
              paymentMode: PaymentMode.wallet,
            };
            return config;
          default:
            config = {
              customerName: customerInfo?.companyName ?? '',
              paymentMode: PaymentMode.none,
              paymentId: paymentID,
              transactionId: transactionID,
            };
            return config;
        }
      } else {
        return config;
      }
    } else {
      if (
        !areNil([
          offlinePaymentDetailsResponse,
          offlinePaymentDetailsResponse.data,
          offlinePaymentDetailsResponse.data?.paymentMode,
        ])
      ) {
        const paymentMode = offlinePaymentDetailsResponse?.data?.paymentMode
          ? offlinePaymentDetailsResponse?.data?.paymentMode
          : PaymentMode.none;
        const paymentID = offlinePaymentDetailsResponse?.data?.paymentRefCode;
        const paymentDate = offlinePaymentDetailsResponse?.data?.paymentDate;
        const paymentRefCode =
          offlinePaymentDetailsResponse?.data?.paymentRefCode;
        switch (paymentMode?.toLocaleLowerCase()) {
          case PaymentMode.cash: {
            config = {
              paymentMode: PaymentMode.cash,
              paymentId: paymentID,
              transactionId: '',
              paymentDate: paymentDate,
              customerName: customerInfo?.companyName ?? '',
            };
            return config;
          }
          case PaymentMode.cheque: {
            config = {
              paymentMode: PaymentMode.CHEQUE,
              paymentDate: paymentDate,
              customerName: customerInfo?.companyName ?? '',
              paymentId: paymentRefCode,
            };
            return config;
          }
        }
      } else {
        return config;
      }
    }
    return config;
  };
  const getSellerBankAccount = () => {
    if (
      !areNil([
        sellerBankAccountResponse,
        sellerBankAccountResponse?.data,
        sellerBankAccountResponse?.data?.bankAccounts,
        sellerBankAccountResponse?.data?.bankAccounts[0],
        sellerDataResponse.data,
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
          sellerBankAccountResponse?.data?.bankAccounts[0].micr ?? undefined,
      };
    } else {
      return {
        sellerName: undefined,
        bankAccountNumber: undefined,
        bankMICR: undefined,
      };
    }
  };
  return {
    isPaymentLoading: paymentDetailsResponse.isFetching,
    isSellerLoading: sellerDataResponse.isFetching,
    getSellerDataAPI,
    getTransactionDetailsAPI,
    getPaymentDetails,
    getSellerBankAccount,
  };
};
