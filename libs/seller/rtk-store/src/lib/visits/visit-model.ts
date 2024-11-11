import { OrderImportSourceEnum } from '../helpers';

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
  activities?: Activities;
  workspaceId?: string;
  locationStatus?: string;
  teamMemberDetails?: TeamMemberDetails;
  customerDetails?: CustomerDetails;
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
  customerId: string;
  lat: string;
  lng: string;
  visitedDateTime: string;
  createdDate: string;
  updatedDate: string;
  locationStatus: string;
  teamMemberId: string;
  workspaceId: string;
}
export interface RecordCheckInRequest {
  body: {
    teamMemberId: string;
    customer_Id: string;
    lat: string;
    lng: string;
    visitedDateTime: string;
  };
  params: {
    sellerWorkspaceId: string;
  };
}
export interface VisitCustomerRes {
  visits: VisitResponse[];
}

export interface VisitCustomerReq {
  customerId?: string;
  teamMemberId?: string;
  sellerWorkspaceId: string;
  isSeller: boolean;
  startDate: string;
  endDate: string;
}

export interface TeamMemberDetails {
  id: string;
  workspaceId: string;
  employeeCode: string;
  employeeName: string;
  email: string;
  userType: string;
  userRole: string;
}

export interface Activities {
  orders: OrderActivity[];
  payments: PaymentActivity[];
}
export interface PaymentActivity {
  id: string;
  sellerWorkspaceId: string;
  paymentDate: string;
  amountPaid: number;
  allocatedAmount: number;
  currencyCode: string;
  status: string;
  paymentType: string;
  paymentMode: string;
  paymentRefCode: string;
  teamMemberId: null | string;
}
export interface OrderActivity {
  id: number;
  orderPlacedAt: string;
  totalQuantity: number;
  totalLineItems: number;
  refOrderNumber: string;
  totalWithTax: string;
  importSource: OrderImportSourceEnum;
  poFileId: string;
}

interface CustomerDetails {
  id: string;
  phone: string;
  name: string;
  companyName: string;
  physicalAddress: {
    address1: string;
    address2: string;
  };
  cityName: string;
  location: number[] | null;
}

export interface CustomerLocationUpdateReq {
  visitId: string;
  sellerWorkspaceId: string;
  body: {
    lat: number;
    lng: number;
    physicalAddress: string;
  };
}

export interface CustomerLocationUpdateRes {
  status: number;
  message: string;
}
