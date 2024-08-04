import { getProductsDetailsResponse } from '../orders';

export interface CreateCampaignRequest {
  workspaceId: string;
  sellerWorkspaceId: string;
  body: any;
}

interface Message {
  message: string;
}    

export interface CreateCampaignResponse {
  statusCode: number;
  message: Message;
}

export interface CampaignListRequest {
  workspaceId: string;
  sellerWorkspaceId: string;
}

export interface campaginAsset {
  id: number;
  createdAt: string;
  updatedAt: string;
  name: string;
  type: string;
  mimeType: string;
  width: number;
  height: number;
  fileSize: number;
  source: string;
  preview: string;
  focalPoint: {
    x: number;
    y: number;
  };
}

export interface CampaignItem {
  id: string;
  createdDate: string;
  updatedDate: string;
  code: string;
  name: string;
  description: string;
  channelId: number;
  productVariants: getProductsDetailsResponse[];
  assets: campaginAsset[];
}

export interface CampaignListResponse {
  statusCode: number;
  message: string;
  data: CampaignItem[];
}

export interface CampaignResponse {
  statusCode: number;
  message: string;
  data: CampaignItem;
}

export interface CampaignRequest {
  campaignId: string;
  workspaceId: string;
  sellerWorkspaceId: string;
}
