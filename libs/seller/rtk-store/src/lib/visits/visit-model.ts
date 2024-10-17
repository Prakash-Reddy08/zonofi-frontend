export interface VisitResponse {
  id: string;
  createdDate: string;
  updatedDate: string;
  teamMemberId: string;
  customerId: string;
  lat: string;
  lng: string;
  employeeName: string;
  visitedDateTime?: string;
  workspaceInfo?: {
    spaceName: string | null;
    address?: {
      city: string;
      state: string;
      country: string;
      postcode: string;
    };
  };
}

export interface VisitRequestParams {
  userId?: string;
  startDate: string;
  endDate: string;
  teamMemberId?: string;
  sellerWorkspaceId?: string;
  isSeller?: boolean;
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
  userId?: string;
  customerId: string;
  lat: string;
  lng: string;
  visitedDateTime: string;
  workspaceId: string;
  teamMemberId?: string;
}
