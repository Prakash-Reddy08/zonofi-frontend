import { store } from '../root/ReduxStore.store';

export interface CustomerInviteResponse {
  inviteId: string;
  seller: Seller;
  buyer: Buyer;
  waConfig?: WAConfig;
  isMember?: boolean;
  teamMemberId?: string;
  workspaceConfig?: WorkspaceDefaults;
}

export interface WorkspaceDefaults {
  currency: string;
  timezone: string;
}

export interface Seller {
  workspaceId: string;
  name: string;
  shortName?: string;
  address?: any;
  phone: string;
  userId?: string;
  profileImg?: string;
}

export interface Buyer {
  workspaceId: string;
  name: string;
  address?: any;
  phone: string;
  customerCode?: string;
  userId?: string;
  inviteType?: string;
  waSessionId?: string;
}

export interface WAConfig {
  wabaId: string;
  whatsappPhoneNo: string;
}
export interface LastLinkClicked {
  path: string;
  inviteId: string;
}

export interface CustInviteAddress {
  neighborhood: string;
  suburb: string;
  apartment: string;
  postcode: string;
  city: string;
  state: string;
  country: string;
}

export type CustInviteRootState = ReturnType<typeof store.getState>;

export interface CustomerInviteDetailsResponse {
  id: string;
  inviteId: string;
  name: string;
  sellerWorkspaceImage: string;
  email: any;
  companyName: string;
  gstin: any;
  businessPAN: any;
  distributorCode: string;
  postalCode: any;
  importSource: any;
  location: {
    lat: any;
    lng: any;
  };
  physicalAddress: any;
  shippingAddress: {
    city: string;
    state: string;
    countryCode: string;
    pincode: string;
  };
  distributorChannel: any;
  CSTNumber: any;
  telephone: string;
  token: any;
  cityId: any;
  districtId: any;
  cityName: any;
  createdDate: string;
  updatedDate: string;
  dlExpiry: any;
  dlNumber: any;
  grossCreditLimit: any;
  creditLimitPeriod: any;
  tags: any;
  fulfillmentLocationCode: any;
  countryId: any;
  stateId: any;
  languageCode: string;
  stateDetails: {};
  cfa: {
    id: string;
    salesOrg: string;
    cfaCode: string;
    name: string;
    divisions: {
      id: string;
      name: string;
      code: string;
      isActive: boolean;
    }[];
  }[];
  invite: {
    id: string;
    phone: string;
    phone2: string;
    inviteType: string;
    userType: any;
    isActive: boolean;
    isArchive: boolean;
    senderUserId: string;
    invitedUserId: string;
    senderWorkspaceId: string;
    invitedWorkspaceId: string;
    status: string;
    createdDate: string;
    updatedDate: string;
  };
  customerGroups: any[];
  waConfig: {
    wabaId: string;
    whatsappPhoneNoId: string;
    whatsappPhoneNo: string;
    provider: string;
    isDefault: boolean;
  };
  workspace: {
    id: string;
    spaceName: string;
    location: string;
    address: string;
    defaultCurrencyCode: string;
    timezone: string;
  };
  priceLists: any[];
  routes: any[];
  segments: {
    id: string;
    channelName: string;
    type: string;
    folderId: string;
  }[];
}
