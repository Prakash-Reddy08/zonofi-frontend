export interface GetInvoicesRequest {
    pageNo: number;
    pageSize: number;
    sortBy: string;
    sortDirection: string;
    status: any;
    eInvoice: boolean;
    startDate: string;
    endDate: string;
    customerName: string;
    docNumber: string;
    invoiceDate: string | null;
    workspaceId: string;
}

export interface InvoicesResponse {
    startRecord: number,
    endRecord: number,
    totalInvoices: number,
}

export interface GetInvoicesResponse {
    invoices: InvoicesResponse,
    pageNo: number,
    sortBy: string
}
export interface AuthorizationTokenRequest {
    workspaceId: string;
}

export interface deleteInvoiceRequest {
    workspaceId: string;
    id: string;
}
export type retryInvoiceRequest =  deleteInvoiceRequest
export type cancelInvoiceRequest = deleteInvoiceRequest