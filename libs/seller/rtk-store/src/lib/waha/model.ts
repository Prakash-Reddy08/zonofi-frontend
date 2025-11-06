export interface GetConnectedUsersApiRequest {
  sellerWorkspaceId: string;
  id?: string;
}
export interface CreateLinkApiRequest {
  body: {
    workspaceId: string;
    phoneNumber: string;
    provider: string;
    projectId?: string;
    password?: string;
    email?: string;
    wabaId?: string;
    disableMessageEventWebhooks?: boolean;
    isCoexistence?: boolean;
  };
  params: {
    sellerWorkspaceId: string;
    id?: string;
  };
}

export interface CreateLinkApiResponse {
  message: string;
  waConfigSaved: WaConfig;
  qrCode: string;
}

export enum ConnectedUsersStatusEnum {
  STOPPED = 'STOPPED',
  SCAN_QR_CODE = ' SCAN_QR_CODE ',
  STARTING = 'STARTING',
  WORKING = 'WORKING',
  FAILED = 'FAILED',
  active = 'active',
}

export interface GetConnectedUsersApiResponse {
  id: string;
  createdDate: string;
  updatedDate: string;
  workspaceId: string;
  wabaId: string | null;
  whatsappPhoneNoId: string | null;
  whatsappPhoneNo: string;
  namespaceId: string | null;
  provider: string;
  sid: string | null;
  qualityRating: string | null;
  messageLimit: string | null;
  isDefault: boolean;
  status: ConnectedUsersStatusEnum;
  displayName: string;
  profilePic?: string;
  projectId: string | null;
  isCatalogueSyncEnable?: boolean;
  isCoexistence?: boolean;
}

interface WaConfig {
  id: string;
  workspaceId: string;
  whatsappPhoneNo: string;
  provider: string;
  status: string;
  wabaId: string | null;
  whatsappPhoneNoId: string | null;
  namespaceId: string | null;
  userToken: string | null;
  sid: string | null;
  qualityRating: string | null;
  messageLimit: string | null;
  displayName: string | null;
  projectId: string | null;
  createdDate: string;
  updatedDate: string;
  isDefault: boolean;
}

export interface UpdateWahaQRCodeResponse {
  qrCode: string;
}
export interface UpdateWahaQRCodeRequest {
  id: string;
  sellerWorkspaceId: string;
}

export interface DeleteUserEntryResponse {}

export interface DeleteUserEntryRequest {
  id: string;
  sellerWorkspaceId: string;
}

export interface makeWabaAsDefaultResponse {}

export interface makeWabaAsDefaultRequest {
  sellerWorkspaceId: string;
  waConfigId: string;
  workspaceId: string;
  provider: string;
  isDefault: boolean;
  active: boolean;
}

export interface DisconnectWahaResponse {}
export interface DisconnectWahaRequest {
  id: string;
  sellerWorkspaceId: string;
}

export interface GetWaGroupMessagesResponse {
  groupInfo: {
    id: string;
    name: string;
    icon: string;
    size: number;
    participants: {
      id: string;
      name: string;
    }[];
  };
  messages: {
    id: string;
    timestamp: number;
    from: string;
    fromMe: boolean;
    hasMedia: boolean;
    mediaUrl?: string;
    mimeType?: string;
    body: string;
    fullName?: string;
    name: string;
    status: string | null;
  }[];
}

export interface GetWaGroupMessagesRequest {
  sessionId: string;
  messageId: string;
  sellerWorkspaceId: string;
  limit: number;
  lte?: number;
  gte?: number;
  timestamp?: number;
}

export interface GenerateEmbeddedSignupLinkResponse {
  success: boolean;
  message: string;
  esLink: string;
  esLinkID: string;
}

export interface GenerateEmbeddedSignupLinkRequest {
  sellerWorkspaceId: string;
}

export interface GetWahaGroupsRequest {
  sellerWorkspaceId: string;
  id: string;
}

export interface WahaGroups {
  id: string;
  name: string;
  size: number;
  icon: string;
  existing: boolean;
  name_match: boolean;
  participants: {
    id: string;
    admin: string;
    name?: string;
  }[];
}

export interface GetWahaGroupsResponse {
  message: string;
  groups: WahaGroups[];
}

export interface GetWahaGroupMembersRequest {
  sellerWorkspaceId: string;
  body: {
    groupIds: string[];
    id: string;
  };
}

export interface WahaGroupMembers {
  id: string;
  name: string;
  phone: string;
  groups: {
    id: string;
    name: string;
  }[];
  name_match:
    | boolean
    | {
        inviteId: string;
        name: string;
        phone: string;
      }[];

  exists: boolean;
}

export interface GetWahaGroupMembersResponse {
  message: string;
  members: WahaGroupMembers[];
}

export interface CreateBulkWAHACustomersResponse {
  customersCreatedCount: number;
  customersUpdatedCount: number;
  statusCode: number;
  message: string;
  errorCount: number;
  errors: {
    customer: any;
    status: string;
    statusCode: number;
    subCode: string;
    message: string;
    entity: any;
  }[];
  createdCustomers: {
    priceListCriteria: string;
    phone: string;
    customerDetails: {
      customerCode: string;
      companyName: string;
      languageCode: string;
    };
    senderWorkspaceId: string;
    senderUserId: string;
    cfaWithId: {
      divisionId: string;
      fulfillmentLocationId: string;
      isActive: boolean;
    }[];
    distributorCode: string;
    inviteId: string;
    updatedCustomers: any[];
  }[];
}

export interface CreateBulkWAHACustomersRequest {
  sellerWorkspaceId: string;
  body: {
    customers: {
      inviteId?: string;
      phone: string;
      customerName: string;
      groups: {
        id: string;
        name: string;
      }[];
      customerDetails: {
        inviteId?: string;
        customerCode?: string;
        companyName: string;
      };
      senderWorkspaceId: string;
    }[];
  };
}

export interface DeleteWabaAccountRequest {
  params: {
    id: string;
    sellerWorkspaceId: string;
  };
}

export interface EmbeddedSignupCallbackRequest {
  event: string;
  esLinkID: string;
  data: {
    phone_number_id: string;
    waba_id: string;
    started?: boolean;
    current_step?: string;
    error_message?: string;
  };
  sellerWorkspaceId: string;
}

export interface EmbeddedSignupCallbackResponse {
  message: string;
  requestId: number;
}

export interface ReSyncWhatsappCatalogueRequest {
  body: {
    wabaId: string;
    workspaceId: string;
    catalogueName: string;
    waConfigId?: string;
    provider: string;
    isCatalogueSyncEnable?: boolean;
    catalogueId?: string;
  };
  params: {
    sellerWorkspaceId: string;
  };
}

export interface UpdateFbmDetailsRequest {
  body: {
    fbmId: string;
    pageId: string;
  };
  params: {
    sellerWorkspaceId: string;
  };
}
export interface ToggleWhatsappCatalogueRequest {
  body: {
    waConfigId: string;
    workspaceId: string;
    isCatalogueSyncEnable: boolean;
    catalogueName: string;
    provider: string;
    wabaId?: string;
  };
  params: {
    sellerWorkspaceId: string;
  };
}

export interface UpdateCatalogueDetailsRequest {
  params: {
    sellerWorkspaceId: string;
  };
  body: {
    catalogueName: string;
    catalogId: string;
    wabaId: string;
    waConfigId: string;
  };
}
