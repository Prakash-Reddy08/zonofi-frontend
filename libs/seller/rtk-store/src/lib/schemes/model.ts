export interface CreateBuyXGetYRequest {
  name: string;
  enabled: boolean;
  startsAt: string;
  endsAt: string;
  qtyX: string;
  qtyY: string;
  SkusX: string[];
  SkusY: string[];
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
  couponCode: null;
  perCustomerUsageLimit: null;
  name: string;
  enabled: boolean;
  promotionType: null | string;
  skusX: string[];
  skusY: string[];
  sku: string[];
  variantIdsX?: Array<number | null>;
  variantIdsY?: Array<number | null>;
  qtyX?: string;
  qtyY?: string;
  id: number;
  minimumQty?: string;
  discountPercentage?: number;
}

export interface CreateProductPercentageDiscount {
  name: string;
  enabled: boolean;
  startsAt: Date;
  endsAt: Date;
  minimumQty: string;
  discountPercentage: number;
  skus: string[];
}
