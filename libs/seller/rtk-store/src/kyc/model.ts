export interface KycStatusRequest {
  workspaceId: string;
  includeStep: boolean;
}

export interface KycStatusResponse {
  id: string;
  createdDate: string;
  updatedDate: string;
  workspaceId: string;
  kycStatus: string;
  approvedAt: null | string;
  rejectedAt: null | string;
  remark: string;
  remarkBy: null;
  kycSteps: KycStep[];
  statusCode?: number;
  responseStatus?: string;
}

export interface KycStep {
  id: string;
  createdDate: string;
  updatedDate: string;
  kycStepType: string;
  kycStepStatus: string;
  gstNumber: null | string;
  aadharNumber: null | string;
  IFSCCode: null | string;
  panNumber: null | string;
  bankAccountNumber: null | string;
  documentDate: string | null;
  fileName: string | null;
  approvedAt: null | string;
  rejectedAt: null | string;
  remark: string;
  remarkBy: null | string;
  uploadedBy: null;
  ipAddress: null;
}

export interface PanVerificationRequest {
  workspaceId: string;
  panNumber: string;
  documentDate: string;
  base64Content: string;
  contentType: string;
}

export interface AadharVerificationRequest {
  workspaceId: string;
  aadharNumber: string;
}

export interface BankAccountVerificationRequest {
  workspaceId: string;
  accountNumber: string;
  IFSCCode: string;
  isUsedForSettlement: boolean;
}

export interface BankAccountVerificationResponse {
  statusCode: number;
  message: string;
  subCode: string;
  responseStatus: string;
}

export interface KycSummary {
  kycStatus?: string;
  bankStatus: string | null;
  invoiceExists: boolean;
  statusCode?: number;
  responseStatus?: string;
}

export interface PanImage {
  data: string;
  mime: string;
  path: string;
}
