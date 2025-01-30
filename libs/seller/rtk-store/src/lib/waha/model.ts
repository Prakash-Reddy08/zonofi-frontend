export interface GetConnectedUsersApiRequest {
  sellerWorkspaceId: string;
}

export interface CreateWahaLinkApiRequest {
  body: { workspaceId: string; provider: string; phoneNumber: string };
  params: {
    sellerWorkspaceId: string;
    id?:string;
  };
}

export interface GetConnectedUsersApiRequest {
  sellerWorkspaceId: string;
}

export interface UpdateWahaLinkQRCodeResponse {

}

export interface  UpdateWahaLinkQRCodeRequest {
  sellerWorkspaceId: string;
  id: string;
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
  status: string;
  displayName: string;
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

export interface CreateWahaLinkApiResponse {
  message: string;
  waConfigSaved: WaConfig;
  qrCode: string;
}
