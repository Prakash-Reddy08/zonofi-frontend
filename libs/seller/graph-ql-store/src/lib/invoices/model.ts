import type {
  query_root,
  query_rootGenqlSelection,
  QueryResult,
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
    } | null;
  };
  updated_at: string;
}

export type TurnoverInvoicesResponse = {
  data: {
    turnoverinvoice: Turnoverinvoice[];
    turnoverinvoice_aggregate?: {
      aggregate?: {
        count: number;
      } | null;
    };
  };
};
