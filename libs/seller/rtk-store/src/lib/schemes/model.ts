import { Cfa } from '../products';

export interface CreateBuyXGetYRequest {
  name: string;
  enabled: boolean;
  startsAt: string;
  endsAt: string;
  qtyX: string;
  qtyY: string;
  SkusX: string[];
  SkusY: string[];
  promotionCode: string | null;
}

export interface ConditionsActions {
  code: string;
  args: ConditionsActionsArgs[];
}

export interface ConditionsActionsArgs {
  name: string;
  value: null[] | string;
}

export interface SchemesRequest {
  pageNo?: number;
  pageSize?: number;
  sortBy?: string;
  sortDirection?: string;
  promotionType?: string;
  startDate?: string;
  endDate?: string;
  skuCode?: string;
  status?: string[];
  divisionIds?: string[];
  schemeCode?: string;
  searchKey?: string;
}

export interface Schemes {
  promotions: Scheme[];
  totalRecords: number;
  startRecord: number;
  endRecord: number;
}

export interface Scheme {
  startsAt: string | Date;
  endsAt: string | Date;
  couponCode: any;
  perCustomerUsageLimit: any;
  name: string;
  enabled: boolean;
  promotionCode: string | null;
  promotionType: string;
  skusX: string[];
  skusY: string[];
  pts: number;
  upc: string;
  discountPercentage: number;
  sku: any[];
  baseUom?: string;
  variantIdsX: string;
  variantIdsY: string;
  id: number;
  qtyX?: string;
  qtyY?: string;
  minimumQty: string;
  productVariantIds?: string;
  title: string;
  qtyXFrom?: string;
  qtyXTo?: string;
  cfaDetails?: Cfa[];
}
export interface Schemes {
  promotions: Scheme[];
  totalRecords: number;
  startRecord: number;
  endRecord: number;
}

export interface CreateProductPercentageDiscount {
  promotionCode: string | null;
  name: string;
  enabled: boolean;
  startsAt: string;
  endsAt: string;
  minimumQty: string;
  discountPercentage: number;
  skus: string[];
}

export interface CreateSchemeInputs {
  name: string;
  startsAt: string;
  endsAt: string;
  minimumQty?: string;
  discountPercentage?: number;
  skus?: string[];
  qtyX?: string;
  qtyY?: string;
  SkusX?: string[];
  SkusY?: string[];
  promotionCode: string;
}

export interface GetScheme {
  startsAt: string | Date;
  endsAt: string | Date;
  couponCode: null;
  perCustomerUsageLimit: string | null;
  name: string;
  enabled: boolean;
  promotionType: null | string;
  sku: string;
  variantIdsX?: Array<number | null>;
  variantIdsY?: Array<number | null>;
  qtyX?: string;
  qtyY?: string;
  id: number;
  minimumQty?: number | string;
  discountPercentage?: number;
  promotionCode: string | null;
  packSize: number;
  baseUom: string | null;
  boxQty: string;
  pts: number | string;
  ptr: string;
  mrp: number | string | null;
  upc: string;
  maximumQty: number | string;
  freeQty?: string;
  cfa: Cfa[];
}
