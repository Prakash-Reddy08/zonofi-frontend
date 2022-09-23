// export interface EventPayload {
//   id: string;
//   userId: string;
//   workspaceId: string;
//   createdDate: number;
//   name: string;
//   description: string;
//   status: string;
//   type: string;
// }

export interface DownloadTask {
  id: string;
  createdDate: number;
  status: string;
  taskType: string; // ledger
  contentType: string; // csv
  workspaceId: string;
  data: any; // partworkspaceId etc
}
