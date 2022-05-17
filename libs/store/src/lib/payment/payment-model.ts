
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
  paymentTransaction: PaymentTransaction;
  statusCode: number;
  responseStatus: string;
}

export interface PaymentTransaction {
  id: string;
  createdDate: Date;
  updatedDate: Date;
  sellerWorkspaceId: string;
  buyerWorkspaceId: string;
  inviteId: string;
  paymentDate: Date;
  amountPaid: number;
  allocatedAmount: number;
  currencyCode: string;
  status: string;
  paymentType: string;
  paymentMode: string;
  paymentProvider: null;
  payeeAccountRefNumber: null;
  payeeAccountHost: null;
  proofOfPayment: null;
  approvedBy: null;
  createdBy: string;
  paymentRefCode: string;
  instrumentNumber: null;
  instrumentDate: null;
  bankName: null;
  bankAccountNumber: null;
  narration: null;
  source: string;
  teamMemberId: null;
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
