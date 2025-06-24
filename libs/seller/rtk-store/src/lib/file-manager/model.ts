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
  data: { files: ListZoFileResponse[]; nextToken?: string };
}

export interface ListZoFileResponse {
  id: string;
  name: string;
  isDir: boolean;
  documentType: string;
  subType?: string;
  tags?: ZoFileTag[];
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
  subType?: string;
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

export interface FileObject {
  id: string;
  documentType: string;
  subType?: string;
  type: 'folder' | 'file';
  name: string;
  suffix?: string;
}

export type FileType = 'folder' | 'file';

export interface FolderPath {
  id: string;
  documentType: string;
  name: string;
  subType?: string;
  suffix?: string;
}

export enum FileOperationsEnum {
  RENAME = 'rename',
  ASSIGN_TAG = 'assign_tag',
  MOVE = 'move',
  COPY = 'copy',
  DELETE = 'delete',
  DOWNLOAD = 'download',
  VIEW = 'view',
}
