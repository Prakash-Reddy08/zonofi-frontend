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
  qtyX?: number;
  qtyY?: number;
  id: number;
  minimumQty?: number;
  discountPercentage?: number;
  promotionCode: string | null;
}

export interface GetScheme {
  startsAt: Date;
  endsAt: Date;
  couponCode: null;
  perCustomerUsageLimit: null;
  name: string;
  enabled: boolean;
  promotionType: null | string;
  skusX: string[];
  skusY: string[];
  sku: string;
  variantIdsX?: Array<number | null>;
  variantIdsY?: Array<number | null>;
  qtyX?: number;
  qtyY?: number;
  id: number;
  minimumQty?: number;
  discountPercentage?: number;
  promotionCode: string | null;
  packSize:number,
  baseUom:string,
  boxQty:number,
  pts:string,
  ptr:string ,
  mrp:string,
  upc:string,
  maximumQty?: number;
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