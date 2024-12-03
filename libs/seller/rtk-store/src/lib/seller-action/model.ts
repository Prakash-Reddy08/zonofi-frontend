export interface ParsedPaymentDetails {
  paymentDate: string;
  paymentTime?: string;
  amountPaid: string | number;
  currencyCode: string;
  paymentMode: string;
  paymentType?: string;
  instrumentNumber?: string;
  bankReference?: string;
  paymentProvider?: string;
  narration?: string;
  upiId?: string;
  paymentRefCode: string;
  instrumentDate?: string;
  bankName?: string;
  bankAccountNumber?: string;
  cardNumber?: string;
  cardType?: string;
  cardNetwork?: string;
  clearingDate?: string;
}

export interface PaymentEditableData {
  label: string;
  value: string;
  field?: string;
  keyboardType?: any;
  validationRules?: any[];
  prefix?: string;
}
