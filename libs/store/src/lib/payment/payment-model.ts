
import { PaymentMode } from '@zonofi/helpers';
import { ErrorVariants } from '@zonofi/helpers';
import { Invoice } from '../invoice';
import { store } from '../root/ReduxStore.store';

export interface Order {
  id: string;
  amount: number;
  currency: string;
  note: string;
}

export interface PaymentError{
  message : string, 
  type: ErrorVariants, 
  canDisplay: boolean, 
  responseStatus: string
}
export interface Customer {
  name: string;
  phone: string;
  email: string;
}
export interface CreatePaymentResponse {
  paymentRequestId: string;
  appId: string;
  notifyUrl: string;
  cfToken: string;
  order: Order;
  customer: Customer;
  statusCode: number;
  responseStatus: string;
}

export interface CreatePaymentResponseWeb {
  paymentLink: string;
  orderToken: string;
  paymentRequestId: string;
  currencyCode: string;
  statusCode: number;
  responseStatus: string;
}

export interface CreatePaymentRequest {
  sellerWorkspaceId?: string;
  inviteId?: string;
  amountPaid: number;
  currencyCode: string;
  env?: string;
}

export interface SellerDetails {
  id: string;
  name: string;
}
export interface BuyerDetails {
  id: string;
  name: string;
}

export type PaymentRootState = ReturnType<typeof store.getState>;

export interface RequestPayload {
  orderId: string;
  orderAmount: number;
  orderCurrency: string;
}

export interface ResponsePayload {
  status: string;
  cftoken: string;
  message: string;
}

export interface GetPaymentResponse {
  id: string;
  createdDate: Date;
  updatedDate: Date;
  transactionDate?: Date;
  amountPaid: number;
  status: string;
  currencyCode: string;
  paymentProvider: string;
  paymentMode: string;
  paymentLink?: string;
  gatewayCode: string;
  gatewayRefCode: string;
  requestPayload: RequestPayload;
  responsePayload: ResponsePayload;
  responseCode: string;
  paymentResponseMsg: string;
  statusCode: number;
  responseStatus: string;
}

export interface PaymentHistory {
  payments: Payment[];
  total: number;
  startRecord: number;
  endRecord: number;
  statusCode: number;
  responseStatus: string;
}

export interface Payment {
  id: string;
  paymentRequestId?: string;
  customerName: string;
  paymentDate: string;
  paymentRefCode: string;
  amountPaid: number;
  paymentType: string;
  paymentMode: string;
  inviteId: string;
  sellerWorkspaceId: string;
  buyerWorkspaceId?: string;
  status: string;
  createdDate: string;
  updatedDate: string;
  currencyCode: string;
  instrumentNumber?: string;
  instrumentDate: any;
  bankName?: string;
  bankAccountNumber?: string;
  narration?: string;
  teamMemberId?: string;
  invoices: Invoice[];
}

export interface PaymentTransactionDetailsResponse {
  id: string;
  createdDate: string;
  updatedDate: string;
  transactionDate?: null;
  amountPaid: number;
  status: string;
  currencyCode: string;
  paymentProvider: string;
  paymentMode: PaymentMode;
  paymentLink?: null;
  gatewayCode: string;
  gatewayRefCode: string;
  requestPayload: RequestPayload;
  responsePayload: ResponsePayload;
  webHookResponse: WebHookResponse;
  responseCode: string;
  paymentResponseMsg: string;
  paymentTransaction: PaymentTransaction | undefined;
  statusCode: number;
  responseStatus: string;
}
export interface RequestPayload {
  order_id: string;
  order_meta: OrderMeta;
  order_amount: number;
  order_currency: string;
  customer_details: CustomerDetails;
}
export interface OrderMeta {
  notify_url: string;
  return_url: string;
}
export interface CustomerDetails {
  customer_id: string;
  customer_email: string;
  customer_phone: string;
}
export interface ResponsePayload {
  entity: string;
  refunds: RefundsOrPaymentsOrSettlements;
  order_id: string;
  payments: RefundsOrPaymentsOrSettlements;
  order_meta: OrderMeta1;
  order_note?: null;
  order_tags?: null;
  cf_order_id: number;
  order_token: string;
  settlements: RefundsOrPaymentsOrSettlements;
  order_amount: number;
  order_splits?: (null)[] | null;
  order_status: string;
  payment_link: string;
  order_currency: string;
  customer_details: CustomerDetails1;
  order_expiry_time: string;
}
export interface RefundsOrPaymentsOrSettlements {
  url: string;
}
export interface OrderMeta1 {
  notify_url: string;
  return_url: string;
  payment_methods?: null;
}
export interface CustomerDetails1 {
  customer_id: string;
  customer_name?: null;
  customer_email: string;
  customer_phone: string;
}
export interface WebHookResponse {
  data: Data;
  type: string;
  event_time: string;
}
export interface Data {
  order: Order;
  payment: Payment;
  customer_details: CustomerDetails1;
}
export interface Order {
  order_id: string;
  order_tags?: null;
  order_amount: number;
  order_currency: string;
}
export interface Payment {
  auth_id?: null;
  payment_time: string;
  cf_payment_id: number;
  payment_group: string;
  bank_reference?: null;
  payment_amount: number;
  payment_method: PaymentMethod;
  payment_status: string;
  payment_message: string;
  payment_currency: string;
}
export interface PaymentMethod {
  upi: Upi;
}
export interface Upi {
  upi_id: string;
  channel?: null;
}
export interface PaymentTransaction {
  id: string;
  createdDate: string;
  updatedDate: string;
  sellerWorkspaceId: string;
  buyerWorkspaceId: string;
  inviteId: string;
  paymentDate: string;
  amountPaid: number;
  allocatedAmount: number;
  currencyCode: string;
  status: string;
  paymentType: string;
  paymentMode: string;
  paymentProvider?: null;
  proofOfPayment?: null;
  approvedBy?: null;
  createdBy: string;
  paymentRefCode: string;
  instrumentNumber?: null;
  instrumentDate?: null;
  bankName?: null;
  bankAccountNumber?: null;
  bankReference?: null;
  channel?: null;
  cardNumber?: null;
  cardNetwork?: null;
  cardType?: null;
  bankCode?: null;
  upiId: string;
  narration?: null;
  source: string;
  teamMemberId?: null;
}
