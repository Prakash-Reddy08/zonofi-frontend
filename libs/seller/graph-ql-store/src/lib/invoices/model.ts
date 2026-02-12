import type {
  query_rootGenqlSelection,
  mutation_rootGenqlSelection,
} from '../graphql-generated';
export interface TurnoverInvoicesRequest {
  sellerWorkspaceId: string;
  query: query_rootGenqlSelection;
}
export interface Turnoverinvoice {
  buyername: string;
  cfa: string;
  created_at: string;
  customerId: string;
  id: string;
  invoice_amount: number;
  invoice_date: string;
  invoice_number: string;
  sellername: string;
  status: string;
  submittedby: string;
  turnoverinvoice_lines_aggregate?: {
    aggregate?: {
      count: number;
      sum: {
        total_amount: number;
      };
    } | null;
  };
  updated_at: string;
  validationStatus?: string | null;
  invoice_validation_status?: Array<{
    validation_status: string;
  }> | null;
  taxableValue?: number | null;
  gst_percentage?: number | null;
  gst_amount?: number | null;
  discount?: number | null;
  secondary_discount?: number | null;
  cumulative_discount?: number | null;
  discount_amount?: number | null;
  cess?: number | null;
  approved_rejected_by?: string | null;
  remark?: string | null;
}

export type TurnoverInvoicesResponse = {
  turnoverinvoice: Turnoverinvoice[];
  turnoverinvoice_aggregate?: {
    aggregate?: {
      count: number;
    } | null;
  };
};

interface BuyerDetails {
  address: string;
  gstin: string;
  name: string;
}

interface DistributorDetails {
  address: string;
  gstin: string;
  name: string;
}

export interface TurnoverInvoiceDetailsRecord {
  id: string;
  invoice_id: string;
  buyerdetails: BuyerDetails | null;
  distributordetails: DistributorDetails | null;
  company_name: string | null;
  created_at: string | null;
  updated_at: string | null;
}

export interface TurnoverInvoiceLine {
  created_at: string; // ISO string
  discount: number;
  hsn_code: string | null;
  serial_no: number | null;
  id: string;
  invoice_id: string;
  unit_price: number;
  product_name: string;
  quantity: number;
  remark: string | null;
  issues: Array<{ field: string; description: string }> | null;
  lastUpdatedBy: string | null;
  sku_code: string;
  scheme_id: string | null;
  status: 'MAPPED' | 'UNMAPPED';
  total_amount: number;
  updated_at: string; // ISO string
  cgst?: number | null;
  sgst?: number | null;
  igst?: number | null;
  cgst_percentage?: number | null;
  sgst_percentage?: number | null;
  igst_percentage?: number | null;
  contribution?: number | null;
  uom?: string | null;
  unit_price_with_tax?: number | null;
  secondary_discount?: number | null;
  cumulative_discount?: number | null;
  discount_amount?: number | null;
  gst_percentage?: number | null;
  gst_amount?: number | null;
  total_amount_with_tax?: number | null;
  taxable_value?: number | null;
  header_discount_percentage?: number | null;
  header_discount_amount?: number | null;
  mapped_product_name?: string | null;
  product_variant_id?: string | null;
  turnover_scheme?: {
    code: string;
    name: string;
  } | null;
}

export interface TurnoverInvoiceDetail {
  buyerdetails: BuyerDetails;
  id: string;
  invoice_id: string;
  turnoverinvoice: {
    approved_rejected_by: string | null;
    buyername: string;
    created_at: string; // ISO string
    customerId: string;
    id: string;
    invoice_amount: number;
    invoice_date: string; // YYYY-MM-DD
    invoice_number: string;
    cfa_id?: string;
    sellername: string;
    status: 'PENDING' | 'APPROVED' | 'REJECTED';
    validationStatus?: string;
    submittedby: string;
    remark: string | null;
    issues: Array<{ field: string; description: string }> | null;
    lastUpdatedBy: string | null;
    turnoverinvoice_lines: TurnoverInvoiceLine[];
    invoice_file?: string | null;
    evaluate_status?: boolean | null;
    approved_rejected_date?: string | null;
    approved_rejected_by_name?: string | null;
    invoice_validation_status?: Array<{ validation_status?: string }>;
    // Footer fields
    taxableValue?: number | null;
    cgst?: number | null;
    sgst?: number | null;
    igst?: number | null;
    gst_percentage?: number | null;
    gst_amount?: number | null;
    discount?: number | null;
    secondary_discount?: number | null;
    cumulative_discount?: number | null;
    discount_amount?: number | null;
    cess?: number | null;
    roundOff?: number | null;
    freight_charges?: number | null;
    total_quantity?: number | null;
    turnoverinvoice_lines_aggregate: {
      aggregate: {
        count: number;
        sum?: {
          total_amount?: number | null;
          total_amount_with_tax?: number | null;
        };
      };
    };
  };
}

export interface TurnoverInvoiceWrapper {
  turnoverinvoice_detail: TurnoverInvoiceDetail;
}

export interface TurnoverInvoicesDetailsResponse {
  turnoverinvoice: TurnoverInvoiceWrapper[];
  turnoverinvoice_details?: TurnoverInvoiceDetailsRecord[];
  turnoverinvoice_line_by_pk?: {
    id: string;
    product_name: string;
    sku_code: string;
    product_variant_id?: string | null;
  };
}
export interface TurnoverInvoicesDetailsRequest {
  sellerWorkspaceId: string;
  query: query_rootGenqlSelection;
}

export interface UpdateTurnoverInvoiceResponse {}
export interface UpdateTurnoverInvoiceRequest {
  query: mutation_rootGenqlSelection;
  sellerWorkspaceId: string;
}
