import type { query_rootGenqlSelection } from '../graphql-generated';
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
    } | null;
  };
  updated_at: string;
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

export interface TurnoverInvoiceLine {
  created_at: string; // ISO string
  discount: number;
  hsh: string | null;
  id: string;
  invoice_id: string;
  price: number;
  product_name: string;
  quantity: number;
  reason: string;
  skucode: string;
  scheme_id: string | null;
  status: 'Pending' | 'Approved' | 'Rejected';
  totalamount: number;
  updated_at: string; // ISO string
  turnover_scheme: {
    code: string;
    name: string;
  };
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
    sellername: string;
    status: 'Pending' | 'Approved' | 'Rejected';
    submittedby: string;
    turnoverinvoice_lines: TurnoverInvoiceLine[];
    turnoverinvoice_lines_aggregate: {
      aggregate: {
        count: number;
      };
    };
  };
}

export interface TurnoverInvoiceWrapper {
  turnoverinvoice_detail: TurnoverInvoiceDetail;
}

export interface TurnoverInvoicesDetailsResponse {
  turnoverinvoice: TurnoverInvoiceWrapper[];
}
export interface TurnoverInvoicesDetailsRequest {
  sellerWorkspaceId: string;
  query: query_rootGenqlSelection;
}

export interface UpdateTurnoverInvoiceResponse {}
export interface UpdateTurnoverInvoiceRequest {
  query: query_rootGenqlSelection;
  sellerWorkspaceId: string;
}
