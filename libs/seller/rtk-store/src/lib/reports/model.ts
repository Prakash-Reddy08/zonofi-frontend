export interface ReportsLoginResponse {
  status: boolean;
  message: string;
  access_token: string;
  token_type: string;
}

export interface OtifAbsoluteOrdersDetailResponse {
  status: boolean;
  message: string;
  data: OtifAbsoluteOrdersDetailData;
}

export interface OtifAbsoluteOrdersDetailData {
  otif_absolute_orders_details: OtifAbsoluteOrdersDetail[];
}


export interface OtifRecivedOrdersDetail {
  order_date: string;
  order_week: number;
  order_month: number;
  order_year: number;
  order_quantity: number;
  order_value: number;
}

export interface OtifReceivedOrdersDetailData {
  groupby_flag: string
  otif_received_orders_details: OtifRecivedOrdersDetail[];
}

export interface OtifReceviedOrdersDetailResponse {
  status: boolean;
  message: string;
  data: OtifReceivedOrdersDetailData;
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

export interface OtifDetailsRequest {
  from_order_date?: string;
  to_order_date?: string;
  company_id?: string;
  groupby_flag?: string;
  company_name: string;
  cfa_id?: string[];
  cfa_name?: string[];
  distributor_id?: string[];
  distributor_name?: string[];
  division_id?: string[];
  division_name?: string[];
  product_id?: string[];
  workspaceId: string;
}
interface OtifOrderFulfilmentDetail {
  fulfilment_rate: number;
  bounce_rate: number;
}

interface OtifOrderFulfilmentDetailData {
  otif_order_fulfilment_details: OtifOrderFulfilmentDetail[]
}

export interface OtifOrderFulfilmentDetailResponse {
  status: boolean;
  message: string;
  data: OtifOrderFulfilmentDetailData;
}
