export enum ScreenOrientationType {
  LANDSCAPE = 'landscape-primary',
  PORTRAIT = 'portrait-primary',
}

export interface ValidateGstInResponse {
  firm_name: string;
  address: UserAddress;
  valid_till: string;
  gstin_number: string;
}

interface UserAddress {
  bnm: string;
  st: string;
  loc: string;
  bno: string;
  dst: string;
  lt: string;
  locality: string;
  pncd: string;
  landMark: string;
  stcd: string;
  geocodelvl: string;
  flno: string;
  lg: string;
}

export interface ValidateGstInRequest {
  gstNumber: string;
  sellerWorkspaceId: string;
  skipWorkspaceCheck?: boolean;
  customerId: string;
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

export interface RecordEngagementRequest {
  sellerWorkspaceId: string;
  workspaceId: string;
  customerId: string;
  campaignId: string;
}

export interface RecordEngagementResponse {
  message: string;
}
