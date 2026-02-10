import type {
  query_rootGenqlSelection,
  turnover_customer,
} from '../graphql-generated';

export interface TurnoverCustomersRequest {
  sellerWorkspaceId: string;
  query: query_rootGenqlSelection;
}

export interface TurnoverCustomer {
  id: string;
  customer_id: string | null;
  customer_name: string | null;
  company_name: string | null;
  total_invoice: number | null;
  total_invoice_amount: number | null;
  mapped_amount: number | null;
  scheme_sku_count: number | null;
  contribution_amount: number | null;
  scheme_count: number | null;
  workspaceId: string | null;
}

export type TurnoverCustomersResponse = {
  turnover_customer: TurnoverCustomer[];
  turnover_customer_aggregate?: {
    aggregate?: {
      count: number;
    } | null;
  };
};

export interface TurnoverCustomerDetailsRequest {
  sellerWorkspaceId: string;
  customerId: string;
  query: query_rootGenqlSelection;
}

export interface TurnoverCustomerDetailsResponse {
  turnover_customer_by_pk: TurnoverCustomer | null;
}

export interface TurnoverCustomerSchemesRequest {
  sellerWorkspaceId: string;
  query: query_rootGenqlSelection;
}

export interface TurnoverCustomerSchemeData {
  id: string;
  code: string;
  name: string;
  start_date: string;
  end_date: string;
  workspace_id: string;
  turnover_scheme_slabs: Array<{
    id: string;
    value: number;
    reward: number;
  }>;
}

export type TurnoverCustomerSchemesResponse = {
  turnover_scheme: TurnoverCustomerSchemeData[];
  turnover_scheme_aggregate?: {
    aggregate?: {
      count: number;
    } | null;
  };
};

export interface TurnoverCustomerInvoicesRequest {
  sellerWorkspaceId: string;
  query: query_rootGenqlSelection;
}

export interface TurnoverCustomerInvoiceData {
  id: string;
  invoice_number: string;
  invoice_date: string;
  invoice_amount: number;
  status: string;
  validationStatus: string | null;
  submittedby: string | null;
  created_at: string;
  turnoverinvoice_lines_aggregate: {
    aggregate: {
      count: number;
    };
  };
  turnoverinvoice_lines: Array<{
    id: string;
    scheme_id: string | null;
    total_amount: number;
    turnover_scheme: {
      id: string;
      code: string;
      name: string;
      start_date: string;
      end_date: string;
    } | null;
  }>;
}

export type TurnoverCustomerInvoicesResponse = {
  turnoverinvoice: TurnoverCustomerInvoiceData[];
  turnoverinvoice_aggregate?: {
    aggregate?: {
      count: number;
    } | null;
  };
};
