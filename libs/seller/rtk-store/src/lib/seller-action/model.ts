export interface ParsedPaymentDetails {
  paymentDate: string;
  amountPaid: string;
  currencyCode: string;
  paymentMode: string;
  paymentType: string;
  instrumentNumber?: string;
  bankReference?: string;
  paymentProvider?: string;
  narration?: string;
  upiId?: string;
  paymentRefCode?: string;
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
  keyboardType?: string;
  validationRules?: any[];
  prefix?: string;
}
