export interface FCUserInvoiceDetailsResponse {
  paid: number;
  unpaid: number;
  overdue: number;
  total: number;
  invoiceCount: number;
  customerCount: number;
  statusCode: number;
  responseStatus: string;
}

export interface FCUserInvoiceDetailsRequestParams {
  workspaceId: string;
  teamMemberId: string;
  customerGroupId: string;
  startDate: string;
  endDate: string;
}
