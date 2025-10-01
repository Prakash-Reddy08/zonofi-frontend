export interface importsPayload {
  count: number;
  data: imports[];
  errors: {};
  success: boolean;
}

interface imports {
  id: string;
  creationTime: string;
  startTime: string;
  lastUpdatedTime: string;
  totalRecords: number;
  failedRecords: number;
  successfulRecords: number;
  processedRecords: number;
  status: string;
  source: string;
  taskType: string;
  uploadedFileName: string;
  workspaceId: string;
}
