export interface VisitResponse {
  id: string;
  createdDate: string;
  updatedDate: string;
  userId: string;
  customerId: string;
  lat: string;
  lng: string;
  visitedDateTime?: string;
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

export interface RecordEngagementRequest {
  sellerWorkspaceId: string;
  workspaceId: string;
  customerId: string;
  campaignId: string;
}

export interface RecordEngagementResponse {
  message: string;
}
