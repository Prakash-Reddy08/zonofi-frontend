import { ProductPromotion } from "../product";

export interface CampaignsRequest {
  workspaceId: string;
  params: {
    sellerWorkspaceId: string;
  };
}
export interface CampaignDetailsRequest {
  workspaceId: string;
  campaignId: string;
  params: {
    customerId?: string;
    sellerWorkspaceId: string;
  };
}

export interface CampaignDetailsResponse {
  data: CampaignDetailsData;
  message: string;
  statusCode: number;
}

export interface CampaignDetailsData {
  id: string;
  createdDate: string;
  updatedDate: string;
  code: string;
  name: string;
  description: string;
  type: string;
  channelId: number;
  productVariants: CampaignDetailsProductVariant[];
  assets: CampaignDetailsAsset[];
}

export interface CampaignDetailsProductVariant {
  createdAt: string;
  updatedAt: string;
  deletedAt: any;
  enabled: boolean;
  isDeleted: boolean;
  ZINS: boolean;
  sku: string;
  sortOrder: number;
  stockOnHand: number;
  stockAllocated: number;
  outOfStockThreshold: number;
  useGlobalOutOfStockThreshold: boolean;
  trackInventory: string;
  id: number;
  taxCategoryId: number;
  productId: number;
  productVariantAttribute: CampaignDetailsProductVariantAttribute;
  productVariantPrices: CampaignDetailsProductVariantPrice[];
  translations: CampaignDetailsTranslation[];
  price: number;
  priceWithTax: number;
  promotions?: ProductPromotion[];
}

export interface CampaignDetailsProductVariantAttribute {
  id: string;
  createdDate: string;
  updatedDate: string;
  productVariantId: number;
  ean: string;
  erpId: string;
  vairantCode: any;
  erpUOM: string;
  packingInfo: any;
  hsnCode: string;
  upcCode: string;
  baseUom: string;
  warrentyInformation: string;
  condition: string;
  packSize: number;
  minOrderQty: number;
  maxOrderQty: number;
  quantity: number;
  qtyMultiplier: number;
  grossWeight: any;
  netWeight: any;
  volume: any;
  MRP: number;
  PTR: number;
  caseSize: any;
  minRemShelfLife: number;
  erpPriceUOM: string;
  isSpecial: any;
  mfgCode: any;
  mfgName: any;
  weightUOM: any;
  volumeUOM: any;
  launchDate: any;
  manufacturingDate: any;
  expiryDate: any;
  bestBeforeOrAfter: any;
  popularity: number;
  bestAfter: any;
  salesOrg: any;
}

export interface CampaignDetailsProductVariantPrice {
  createdAt: string;
  updatedAt: string;
  price: number;
  id: number;
  channelId: number;
}

export interface CampaignDetailsTranslation {
  createdAt: string;
  updatedAt: string;
  languageCode: string;
  name: string;
  shortName: string;
  shortDescription: string;
  id: number;
}

export interface CampaignDetailsAsset {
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
  focalPoint: CampaignDetailsFocalPoint;
  id: number;
}

export interface CampaignDetailsFocalPoint {
  x: number;
  y: number;
}
