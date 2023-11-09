export interface ReportsLoginResponse {
  status: boolean;
  message: string;
  access_token: string;
  token_type: string;
}

export interface OtifAbsoluteOrdersDetailRequest {
  from_order_date?: string;
  to_order_date?: string;
  company_id?: string;
  company_name: string;
  cfa_id?: string;
  cfa_name?: string;
  distributor_id?: string;
  distributor_name?: string;
  division_id?: string;
  division_name?: string;
  product_id?: number;
}

export interface OtifAbsoluteOrdersDetailResponse {
  status: boolean;
  message: string;
  data: OtifAbsoluteOrdersDetailData;
}

export interface OtifAbsoluteOrdersDetailData {
  otif_absolute_orders_details: OtifAbsoluteOrdersDetail[];
}

export interface OtifAbsoluteOrdersDetail {
  cart_quantity: number;
  cart_value: number;
  order_quantity: number;
  order_value: number;
  invoice_quantity: number;
  invoice_value: number;
  qty_shipped_within_tat: number;
  value_shipped_within_tat: number;
}
