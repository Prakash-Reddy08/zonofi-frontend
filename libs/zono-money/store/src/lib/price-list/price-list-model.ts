import { ProductVariant } from '../product';

export interface PriceListDetailsRequest {
  workspaceId: string;
  params: {
    priceListId: string;
    pageNo?: number;
    pageSize?: number;
    sellerWorkspaceId: string;
    customerId: string;
  };
}

export interface PriceListDetailsResponse {
  priceList: PriceList;
  Products: ProductVariant[];
}

export interface PriceList {
  id: string;
  createdDate: string;
  updatedDate: string;
  name: string;
  code: string;
  type: string;
  criteria: string;
  isActive: boolean;
  isArchived: boolean;
  startDate: string;
  endDate: string;
  channelId: number;
  priceConditions: any[];
  priceListItems: {
    id: string;
    createdDate: string;
    updatedDate: string;
    ptr: number;
    pts: number;
    priceListId: string;
    productVariantId: number;
    name: string;
    sku: string;
    minOrderQty: number;
  }[];
}
