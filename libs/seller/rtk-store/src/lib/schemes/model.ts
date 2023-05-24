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
  status?: string;
  divisionIds?: string[];
  schemeCode?: string;
}

export interface Schemes {
  promotions: Scheme[];
  totalRecords: number;
  startRecord: number;
  endRecord: number;
}

export interface Scheme {
  startsAt: Date;
  endsAt: Date;
  couponCode: any;
  perCustomerUsageLimit: any;
  name: string;
  enabled: boolean;
  promotionCode?: string;
  promotionType: string;
  skusX: string[];
  skusY: string[];
  pts: number;
  upc: string;
  discountPercentage: number;
  sku: any[];
  baseUom?: string;
  variantIdsX?: string;
  variantIdsY?: string;
  id: number;
  qtyX?: number;
  qtyY?: number;
  minimumQty?: number;
  maximumQty?: number;
  productVariantIds?: string;
  qtyXFrom?: number;
  qtyXTo?: number;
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
