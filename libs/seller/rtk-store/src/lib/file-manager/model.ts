export interface ListZoFilePrefixRequest {
  workspaceId: string;
  prefix: string;
}

export interface ListZoFilePrefixResponse {
  data: ListZoFileResponse[];
}

export interface ListZoFileResponse {
  id: string;
  name: string;
  isDir: boolean;
}

export interface createZoFilePrefixRequest {
  workspaceId: string;
  uploadReq: createObj[];
}

export interface createObj {
  name: string;
  path: string;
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
  workspaceId: string;
  request: updateObj[];
}

export interface updateObj {
  action: string;
  type: string;
  path: string;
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
  path: string;
  action: string;
  message: string;
  successCount: number;
  failureCount: number;
  failedFiles: string[];
}
