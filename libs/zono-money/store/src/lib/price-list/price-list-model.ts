import { ProductVariant } from '../product';

export enum CriteriaEnum {
  CFA_CUSTOMER = 'cfa-customer-price',
  CFA = 'cfa-price',
  CUSTOMER = 'customer-price',
}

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

export interface CreatePriceListRequest {
  name: string;
  code: string;
  criteria?: string;
  sellerWorkspaceId?: string;
  priceListItems?: UpdatedValue[];
  priceConditions?: PriceConditions[];
  doMerge?: boolean;
  type?: string;
  startDate?: string;
  endDate?: string;
}

export interface UpdatedValue {
  productVariantId: number;
  pts: number;
  ptr: number;
}

export interface PriceConditions {
  criteria?: CriteriaEnum;
  id?: string;
  tobedeleted?: boolean;
}
