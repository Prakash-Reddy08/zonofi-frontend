export interface OrderAddInfo {
  inviteId: string;
  billingRefNumber: string;
  totalWithTax: string;
  suggestedOrderNumber: string;
  erpOrderNumber: string;
  refOrderNumber: string;
  generationType: string;
  orderDate: string;
  itemCount: number;
  status: string;
  orderId: number;
  principalWorkspaceId: string;
  channelId: string;
  channelName: string;
  eventTimestamp: string;
}
export interface InvoiceAddInfo {
  total: number;
  success: number;
  failed: number;
  linkCount: number;
  partyType: string;
}
export interface CustomerAddInfo {
  total: number;
  success: number;
  failed: number;
  linkCount: number;
  partyType: string;
}
export interface LedgerAddInfo {
  partyType: string;
  partyWorkspaceId: string;
}

export interface SettlementAddInfo {
  paymentSettledCnt: number;
  settlementAmount: number;
  settlementUtr: number;
  transferId: number;
  paymentId: string;
  inviteId: string;
}

export interface ClaimAddInfo {
  claimCode: string;
  claimLockTime: string;
  inviteId: string;
  claimedAmount: number;
  claimActivityCount: number;
  status: string;
  claimId: string;
  totalAmount: number;
  taxAmount: number;
  claimYear: string;
  claimMonth: string;
  claimSubmissionDate: any;
  principalWorkspaceId: string;
  channelId: string;
  channelName: string;
  nonClaimedActivityCount: number;
  claimedActivityCount: number;
  invoiceRefNumber: any;
}

export interface Source {
  userId: string;
  companyName: string;
  customerCode: string;
  inviteId: string;
  email: null;
  cityName: null;
  phone: string;
  spaceName: string;
}

export interface EventModel {
  id: string;
  date: string;
  profilePic: string;
  userName: string;
  headerSubText: string;
  message: string;
  entity: EntityType;
  eventType: string;
  addInfo:
    | PaymentAddInfo
    | OrderAddInfo
    | CustomerAddInfo
    | InvoiceAddInfo
    | LedgerAddInfo
    | SettlementAddInfo
    | ClaimAddInfo;
  isRead?: boolean;
}

export interface PaymentAddInfo {
  allocatedAmount: number;
  narration: string;
  id: string;
  createdDate: string;
  proofOfPayment: any;
  approvedBy: any;
  cardNumber: any;
  buyerWorkspaceId: string;
  paymentRefCode: string;
  upiId: any;
  bankName: any;
  cardNetwork: any;
  instrumentNumber: any;
  channel: any;
  source: string;
  currencyCode: string;
  amountPaid: number;
  paymentType: string;
  createdBy: string;
  status: string;
  bankReference: any;
  updatedDate: string;
  sellerWorkspaceId: string;
  paymentProvider: any;
  teamMemberId: string;
  inviteId: string;
  bankAccountNumber: any;
  cardType: any;
  instrumentDate: any;
  bankCode: any;
  memberInfo: MemberInfo;
  paymentMode: string;
  clientInfo: ClientInfo;
  paymentDate: string;
}

export interface MemberInfo {
  mobile: string;
  userId: any;
  inviteStatus: string;
  id: string;
  userRole: string;
  createdDate: string;
  updatedDate: string;
  customerGroups: any[];
  name: string;
  senderWorkspace: SenderWorkspace;
}

export interface SenderWorkspace {
  companyName: any;
  id: string;
  spaceName: string;
  profilePic: any;
  userName: any;
}

export interface ClientInfo {
  status: string;
  id: string;
  seller: Seller;
  buyer: Buyer;
  inviteId: string;
}

export interface Seller {
  workspaceId: string;
  phone: string;
  name: any;
  shortName: string;
  address: Address;
}

export interface Address {}

export interface Buyer {
  workspaceId: string;
  phone: string;
  customerCode: string;
  name: string;
  address: any;
}
export interface MemberInfo {
  id: string;
  inviteId: string;
  status: string;
  seller: Seller2;
  buyer: Buyer2;
}

export interface Seller2 {
  workspaceId: string;
  name: string;
  shortName: string;
  address: any;
  phone: string;
}

export interface Buyer2 {
  workspaceId: any;
  phone: string;
  customerCode: any;
}

export enum EntityType {
  Customer = 'customer',
  Invoice = 'invoice',
  Order = 'order',
  Payment = 'payment',
  Claim = 'claim',
  Ledger = 'ledger',
  Settlement = 'settlement',
}
