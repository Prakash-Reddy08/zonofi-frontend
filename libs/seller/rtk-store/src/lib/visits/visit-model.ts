export interface VisitResponse {
  id: string;
  createdDate: string;
  updatedDate: string;
  userId: string;
  customerId: string;
  lat: string;
  lng: string;
  visitedDateTime?: string;
  workspaceInfo?: {
    spaceName: string | null;
    address: string | null;
  };
}

export interface VisitRequestParams {
  userId: string;
  startDate: string;
  endDate: string;
}
export interface RecordCheckInResponse {
  userId: string;
  customerId: string;
  lat: string;
  lng: string;
  visitedDateTime: string;
  id: string;
  createdDate: string;
  updatedDate: string;
}
export interface RecordCheckInRequest {
  userId: string;
  customerId: string;
  lat: string;
  lng: string;
  visitedDateTime: string;
}
