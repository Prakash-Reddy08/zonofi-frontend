import type { QueryResult } from '../graphql-generated';

export interface TurnoverInvoicesRequest
  extends Record<string, string | number | boolean | null | undefined> {
  sellerWorkspaceId: string;
}

export type TurnoverInvoicesResponse = QueryResult<{
  turnoverinvoice: {
    id: true;
    invoice_number: true;
    invoice_amount: true;
    submittedby: true;
    turnoverinvoice_lines: {
      id: true;
      invoice_number: true;
      product_name: true;
      quantity: true;
      totalamount: true;
    };
  };
}>;
