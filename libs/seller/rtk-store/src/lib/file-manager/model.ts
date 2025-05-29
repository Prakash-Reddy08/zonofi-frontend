export interface ListZoFilePrefixRequest {
  params: {
    sellerWorkspaceId: string;
  };
  body: {
    suffix?: string;
    subType?: string;
    documentType: string;
  };
}

export interface ListZoFilePrefixResponse {
  data: ListZoFileResponse[];
}

export interface ListZoFileResponse {
  id: string;
  name: string;
  isDir: boolean;
  documentType: string;
  subType?: string;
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
  documentType: string;
  tags?: string[];
  target?: string;
}

enum actions {
  delete = 'delete',
  download = 'download'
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
