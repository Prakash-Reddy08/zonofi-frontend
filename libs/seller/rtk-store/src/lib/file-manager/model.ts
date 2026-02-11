export interface ListZoFilePrefixRequest {
  params: {
    sellerWorkspaceId: string;
  };
  body: {
    nextToken?: string;
    suffix?: string;
    subType?: string;
    documentType: string;
  };
}

export interface ListZoFilePrefixResponse {
  data: {
    files: ListZoFileResponse[];
    nextToken?: string;
    defaultFiles: ListZoFileResponse[];
  };
}

export interface ListZoFileResponse {
  id: string;
  name: string;
  isDir: boolean;
  documentType: string;
  subType?: string;
  tags?: ZoFileTag[];
  url?: string;
  isDefault?: boolean;
}

export enum DocumentType {
  INVOICE = 'invoice',
  PAYMENT = 'payment',
  CREDIT_NOTE = 'credit-note',
  DEBIT_NOTE = 'debit-note',
  DISPATCH_NOTE = 'dispatch-note',
}

export const TEMPLATE_TO_DOCUMENT_TYPE: Record<string, DocumentType> = {
  'Invoice.html': DocumentType.INVOICE,
  'Payment.html': DocumentType.PAYMENT,
  'Credit_note.html': DocumentType.CREDIT_NOTE,
  'Debit_note.html': DocumentType.DEBIT_NOTE,
};

export interface UserSelectedZoFileResponse extends ListZoFileResponse {
  selectedDocumentType?: string;
  selectedDocumentNumber?: string;
}

export interface ZoFileTag {
  Key: string;
  Value: string;
}

export interface createZoFilePrefixRequest {
  params: {
    sellerWorkspaceId: string;
  };
  body: {
    uploadReq: createObj[];
  };
}

export interface createObj {
  name: string;
  suffix?: string;
  documentType: string;
  type: string;
}

export interface createZoFilePrefixResponse {
  data: createZoFileResponse[];
}

export interface createZoFileResponse {
  presignedUrl: string;
  fileName: string;
  fileType: string;
}

export interface updateZoFileRequest {
  params: {
    sellerWorkspaceId: string;
  };
  body: {
    request: updateObj[];
  };
}

export interface updateObj {
  action: string;
  type: string;
  suffix?: string;
  subType?: string;
  documentType: string;
  tags?: string[];
  targetPath?: string;
}

export interface updateZoFileResponse {
  data: updateZoFileResponseObj[];
}

export interface updateZoFileResponseObj {
  suffix: string;
  action: string;
  message: string;
  successCount: number;
  failureCount: number;
  presignedUrl: string;
  failedFiles: string[];
}

export interface embedFilesRequest {
  params: {
    sellerWorkspaceId: string;
  };
  files: embedFiles[];
}

export interface embedFilesResponse {
  status: string;
  files_count: number;
}

export interface embedFiles {
  bucket: string;
  key: string;
}

export interface GetIndexingStatusRequest {
  params: { sellerWorkspaceId: string };
  body: { s3Keys: string[] };
}

export interface GetIndexingStatusResponse {
  data: IndexedFileObj[];
}

export interface IndexedFileObj {
  bucket: string;
  s3Key: string;
  tags: { Key: string; Value: string }[];
}

export interface DocumentPreviewRequest {
  params: {
    workspaceId: string;
  };
  body: {
    documentType: string;
    documentNumber: string;
  };
}

export interface DocumentPreviewResponse {
  data: any;
}
