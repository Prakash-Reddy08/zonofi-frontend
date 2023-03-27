export interface importsModel {
  id: string;
  creationTime: string;
  startTime: string;
  lastUpdatedTime: string;
  totalRecords: number;
  failedRecords: number;
  successfulRecords: number;
  processedRecords: number;
  skippedRecords?: any;
  status: string;
  source: string;
  taskType: string;
  uploadedFileName: string;
  reprocessCount?: number;
  workspaceId: string;
}
export interface BatchesListRequest {
  workspaceId: string;
  pageNo: number;
  pageSize: number;
}
export interface Errors {}

export interface BatchesListResponse {
  success: boolean;
  errors: Errors;
  data: importsModel[];
  totalRecord: number;
  startRecord: number;
  endRecord: number;
}
