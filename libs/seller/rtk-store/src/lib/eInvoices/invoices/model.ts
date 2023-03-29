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

interface InvoicesResponse {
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
    userId: string;
}

export interface AuthorizationTokenResponse {
    token: string;
    userId?: string;
}
