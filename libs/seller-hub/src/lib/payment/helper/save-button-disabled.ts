import { PaymentDetailsMap } from '@zonofi/zono-money-store';
import { PaymentModeType } from '../../constants';

export const isSaveButtonDisabled = (
  paymentDetails: PaymentDetailsMap,
  paymentMode?: PaymentModeType
): boolean => {
  const commonRequiredFields = [
    !paymentDetails?.amountPaid,
    !paymentDetails?.paymentDate,
    !paymentDetails?.paymentMode,
    !paymentDetails?.paymentRefCode,
  ];

  let modeSpecificRequiredFields: boolean[] = [];

  switch (paymentMode) {
    case PaymentModeType.CASH:
      break;
    case PaymentModeType.UPI:
      modeSpecificRequiredFields = [
        !paymentDetails?.bankReference, // UTR number is required
        !paymentDetails?.upiId, // UPI is required
      ];
      break;
    case PaymentModeType.CREDIT_CARD:
      modeSpecificRequiredFields = [
        !paymentDetails?.cardNumber, // Card number is required
      ];
      break;
    case PaymentModeType.BNTR:
      modeSpecificRequiredFields = [
        !paymentDetails?.bankAccountNumber, // Account number is required for BNTR
      ];
      break;
    case PaymentModeType.CHQ:
      modeSpecificRequiredFields = [
        !paymentDetails?.instrumentNumber, // Cheque number is required
        !paymentDetails?.bankName, // Bank name is required for cheques
      ];
      break;
    case PaymentModeType.DD:
      modeSpecificRequiredFields = [
        !paymentDetails?.instrumentNumber, // DD number is required
        !paymentDetails?.bankAccountNumber, // Account number is required for DD
      ];
      break;
  }

  return [...commonRequiredFields, ...modeSpecificRequiredFields].some(Boolean);
};
