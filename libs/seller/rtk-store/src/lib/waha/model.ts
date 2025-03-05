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
}

export interface GenerateEmbeddedSignupLinkRequest {
  sellerWorkspaceId: string;
}