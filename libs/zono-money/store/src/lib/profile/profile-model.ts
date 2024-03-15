export interface CashbackLedgerResponse {
  userId: string;
  workspaceId: string;
  mobile: string;
  totalAmount: number;
  items?: ItemsEntity[] | null;
  statusCode: number;
  responseStatus: string;
}
export interface ItemsEntity {
  transactionId: string;
  type: string;
  amount: number;
  payoutStatus: string;
  createdDate: string;
}

export interface CoinsTransactionsResponse {
  userId: string;
  workspaceId: string;
  mobile: string;
  totalAmount: number;
  items?: CoinItemsEntity[] | null;
  statusCode: number;
  responseStatus: string;
}
export interface CoinItemsEntity {
  transactionId: string;
  type: string;
  amount: number;
  action: string;
  createdDate: string;
}
export interface UserRequest {
  email: string;
  mobile: string;
  firstName: string;
  lastName: string;
  city: string;
  userType: string;
  id: string;
  integrationToken: string;
}

export interface UserResponse {
  email: string;
  mobile: string;
  firstName: string;
  lastName: string;
  city: string;
  userType: string;
  id: string;
  integrationToken: string;
  createdAt: string;
  updatedAt: string;
  registeredOn: string;
}
export interface WorkSpaceDetailsRequest {
  workspaceId: string;
  companyName: string;
  companyEmail: string;
  gstin: string;
  businessPAN: string;
  mobile: string;
  legalName: string;
  communicationHierarchy: string;
  defaultCurrencyCode: string;
  timeZone: string;
}
export interface User {
  id: string;
  firstName: string;
  mobile: string;
  email: string;
}

export interface DocumentResponse {
  url: string;
  sequenceNo: string;
  subType: string;
}

export interface DocumentRequest {
  workspaceId: string;
  documentType: string;
  entityId: string;
  mimeType?: string;
  subType: string;
  sequenceNo?: string;
}
